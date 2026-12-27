export interface Column {
    name: string;
    dataType: string;
    isNullable: boolean;
    comment: string;
}

export interface Table {
    schema: string;
    name: string;
    comment: string;
    columns: Column[];
    primaryKeyColumnName: string;
    /** UK1, IDX2처럼 키에 붙은 번호별로 컬럼 이름을 모읍니다. */
    uniqueKeyColumnNames: Record<number, string[]>;
    indexKeyColumnNames: Record<number, string[]>;
    foreignKeyColumnNames: string[];
}

const CREATION_COLUMNS: Column[] = [
    { name: 'created_by', dataType: 'binary(16)', isNullable: false, comment: 'who created' },
    { name: 'created_at', dataType: 'datetime(6)', isNullable: false, comment: 'when created' },
];

const MODIFICATION_COLUMNS: Column[] = [
    { name: 'modified_by', dataType: 'binary(16)', isNullable: false, comment: 'who modified' },
    { name: 'modified_at', dataType: 'datetime(6)', isNullable: false, comment: 'when modified' },
];

interface HistoryColumnOptions {
    hasCreationColumns: boolean;
    hasModificationColumns: boolean;
}

/** 표에 이미 있는 컬럼은 다시 넣지 않습니다. */
export const addHistoryColumns = (
    table: Table,
    { hasCreationColumns, hasModificationColumns }: HistoryColumnOptions,
): Table => {
    // MySQL은 컬럼 이름의 대소문자를 구분하지 않습니다.
    const existingNames = new Set(table.columns.map((column) => column.name.toLowerCase()));
    const historyColumns = [
        ...(hasCreationColumns ? CREATION_COLUMNS : []),
        ...(hasModificationColumns ? MODIFICATION_COLUMNS : []),
    ].filter((column) => !existingNames.has(column.name.toLowerCase()));

    return { ...table, columns: [...table.columns, ...historyColumns] };
};
