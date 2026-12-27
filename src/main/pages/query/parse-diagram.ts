import type { Column, Table } from './table';

export type DiagramParseResult = { isSuccess: true; table: Table } | { isSuccess: false; failures: string[] };

interface DiagramCell {
    id: string;
    parentId: string;
    style: string;
    /** 서식이 바뀌는 곳마다 나뉜 글자 조각입니다. */
    textFragments: string[];
}

interface TableTitle {
    schema: string;
    name: string;
    comment: string;
}

export const SUPPORTED_DATA_TYPES = [
    'bigint',
    'integer',
    'smallint',
    'double',
    'varchar',
    'nvarchar',
    'text',
    'boolean',
    'tinyint',
    'json',
    'date',
    'datetime',
];

const GRAPH_MODEL_PATTERN = /<mxgraphmodel[\s>]/i;
const TABLE_STYLE_PATTERN = /(^|;)shape=table(;|$)/;
const LINE_BREAK_TAG_PATTERN = /<(?:br|\/?div|\/?p)\b[^>]*>/gi;
const TITLE_PATTERN = /^\s*([^\s.]+)\s*\.\s*([^\s.]+)([^]*)$/;
const NULLABLE_MARK = '?';

const fail = (...failures: string[]): DiagramParseResult => ({ isSuccess: false, failures });

/** draw.io는 복사한 도형을 URI 인코딩된 XML로 클립보드에 넣습니다. */
const decodeDiagram = (clipboardText: string) => {
    if (GRAPH_MODEL_PATTERN.test(clipboardText)) return clipboardText;
    try {
        return decodeURIComponent(clipboardText);
    } catch {
        return clipboardText;
    }
};

/** 글자에 서식을 넣으면 셀 값이 HTML이 되므로 글자만 꺼냅니다. */
const extractTextFragments = (cellValue: string) => {
    const cellHtml = cellValue.replace(LINE_BREAK_TAG_PATTERN, '\n$&');
    const cellDocument = new DOMParser().parseFromString(cellHtml, 'text/html');
    const textWalker = cellDocument.createTreeWalker(cellDocument.body, NodeFilter.SHOW_TEXT);
    const textFragments: string[] = [];
    while (textWalker.nextNode()) textFragments.push(textWalker.currentNode.nodeValue ?? '');
    return textFragments;
};

const joinText = (textFragments: string[]) => textFragments.join('').replace(/\s+/g, ' ').trim();

/** 스키마.테이블이 완성되는 조각까지를 이름으로, 그 뒤에 남은 글자를 테이블 설명으로 읽습니다. */
const parseTitle = (textFragments: string[]): TableTitle | null => {
    let heading = '';
    for (const [fragmentIndex, textFragment] of textFragments.entries()) {
        heading += textFragment;
        const titleMatch = TITLE_PATTERN.exec(heading);
        if (!titleMatch) continue;

        const [, schema, name, remainingText] = titleMatch;
        if (remainingText.startsWith('.')) return null;
        return { schema, name, comment: joinText([remainingText, ...textFragments.slice(fragmentIndex + 1)]) };
    }
    return null;
};

const readCells = (diagram: string): DiagramCell[] => {
    const diagramDocument = new DOMParser().parseFromString(diagram, 'text/html');
    return Array.from(diagramDocument.querySelectorAll('mxcell'), (cell) => ({
        id: cell.getAttribute('id') ?? '',
        parentId: cell.getAttribute('parent') ?? '',
        style: cell.getAttribute('style') ?? '',
        textFragments: extractTextFragments(cell.getAttribute('value') ?? ''),
    }));
};

const addKeyColumn = (columnNamesByKey: Record<number, string[]>, keyNumber: number, columnName: string) => {
    columnNamesByKey[keyNumber] = [...(columnNamesByKey[keyNumber] ?? []), columnName];
};

const parseRows = (title: TableTitle, rows: string[][]): DiagramParseResult => {
    const columns: Column[] = [];
    const visitedColumnNames = new Set<string>();
    const primaryKeyColumnNames: string[] = [];
    const uniqueKeyColumnNames: Record<number, string[]> = {};
    const indexKeyColumnNames: Record<number, string[]> = {};
    const foreignKeyColumnNames: string[] = [];
    const failures: string[] = [];

    rows.forEach(([keyText = '', columnName = '', typeText = '', comment = ''], rowIndex) => {
        if (!columnName) {
            failures.push(`${rowIndex + 1}번째 줄에 컬럼 이름이 없습니다.`);
            return;
        }
        if (visitedColumnNames.has(columnName.toLowerCase())) {
            failures.push(`'${columnName}' 컬럼이 두 번 이상 있습니다.`);
            return;
        }
        visitedColumnNames.add(columnName.toLowerCase());

        const keys = keyText ? keyText.split(',').map((key) => key.trim()) : [];
        keys.forEach((key) => {
            const [, numberedKeyName, keyNumber] = /^(uk|idx)(\d+)/i.exec(key) ?? [];
            if (key.toLowerCase() === 'pk') {
                primaryKeyColumnNames.push(columnName);
            } else if (key.toLowerCase() === 'fk') {
                foreignKeyColumnNames.push(columnName);
            } else if (numberedKeyName) {
                const isUnique = numberedKeyName.toLowerCase() === 'uk';
                addKeyColumn(isUnique ? uniqueKeyColumnNames : indexKeyColumnNames, Number(keyNumber), columnName);
            } else {
                failures.push(`'${columnName}' 컬럼에 지원하지 않는 키가 있습니다: ${key || '빈 값'}`);
            }
        });

        if (!SUPPORTED_DATA_TYPES.some((dataType) => typeText.startsWith(dataType))) {
            failures.push(
                typeText
                    ? `'${columnName}' 컬럼에 지원하지 않는 타입이 있습니다: ${typeText}`
                    : `'${columnName}' 컬럼에 타입이 없습니다.`,
            );
            return;
        }

        const isNullable = typeText.endsWith(NULLABLE_MARK);
        columns.push({
            name: columnName,
            dataType: isNullable ? typeText.slice(0, -NULLABLE_MARK.length).trim() : typeText,
            isNullable,
            comment,
        });
    });

    const [primaryKeyColumnName] = primaryKeyColumnNames;
    if (!primaryKeyColumnName) {
        failures.push('기본 키(PK)로 지정한 컬럼이 없습니다.');
    } else if (primaryKeyColumnNames.length > 1) {
        failures.push(`기본 키(PK)는 하나만 지정할 수 있습니다. 현재 ${primaryKeyColumnNames.join(', ')}에 있습니다.`);
    }
    if (failures.length > 0) return fail(...failures);

    return {
        isSuccess: true,
        table: {
            ...title,
            columns,
            primaryKeyColumnName,
            uniqueKeyColumnNames,
            indexKeyColumnNames,
            foreignKeyColumnNames,
        },
    };
};

/** draw.io에서 복사한 표 하나를 읽습니다. 줄마다 키, 이름, 타입, 설명(생략 가능) 순서여야 합니다. */
export const parseDiagram = (clipboardText: string): DiagramParseResult => {
    const diagram = decodeDiagram(clipboardText);
    if (!GRAPH_MODEL_PATTERN.test(diagram)) {
        return fail('클립보드에 draw.io 표가 없습니다. draw.io에서 표를 선택해 복사해 주세요.');
    }

    const cells = readCells(diagram);
    const tableCells = cells.filter((cell) => TABLE_STYLE_PATTERN.test(cell.style));
    if (tableCells.length === 0) return fail('복사한 도형에 표가 없습니다. 템플릿의 표를 사용해 주세요.');
    if (tableCells.length > 1) return fail('표는 한 번에 하나만 변환할 수 있습니다. 표 하나만 복사해 주세요.');

    const [tableCell] = tableCells;
    const rows = cells
        .filter((cell) => cell.parentId === tableCell.id)
        .map((row) => cells.filter((cell) => cell.parentId === row.id).map((cell) => joinText(cell.textFragments)))
        .filter((row) => row.length > 0);
    if (rows.length === 0) return fail('표에 컬럼이 없습니다. 줄을 하나 이상 채워 주세요.');

    const cellCount = Math.max(...rows.map((row) => row.length));
    if (cellCount !== 3 && cellCount !== 4) {
        return fail(`표의 칸이 ${cellCount}개입니다. 키, 이름, 타입, 설명 순서로 3칸이나 4칸이어야 합니다.`);
    }

    const titleText = joinText(tableCell.textFragments);
    if (!titleText) return fail('표 제목이 비어 있습니다. 스키마.테이블 형식으로 적어 주세요.');
    const title = parseTitle(tableCell.textFragments);
    if (!title) return fail(`표 제목을 스키마.테이블 형식으로 바꿔 주세요. 현재 제목: ${titleText}`);

    return parseRows(title, rows);
};
