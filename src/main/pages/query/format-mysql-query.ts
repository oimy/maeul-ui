import type { Table } from './table';

const INDENT = '    ';
const AUTO_INCREMENT_TYPE_PATTERN = /^(bigint|integer|smallint|tinyint)/;

const escapeString = (text: string) => text.replaceAll('\\', '\\\\').replaceAll("'", "''");

export const formatMysqlQuery = (table: Table) => {
    const columnLines = table.columns.map(({ name, dataType, isNullable, comment }) => {
        const isAutoIncrement = name === table.primaryKeyColumnName && AUTO_INCREMENT_TYPE_PATTERN.test(dataType);
        return [
            `${name} ${dataType} ${isNullable ? 'NULL' : 'NOT NULL'} COMMENT '${escapeString(comment)}'`,
            ...(isAutoIncrement ? ['AUTO_INCREMENT'] : []),
        ].join(' ');
    });
    const uniqueKeyLines = Object.entries(table.uniqueKeyColumnNames).map(
        ([keyNumber, columnNames]) => `UNIQUE KEY uk${keyNumber} (${columnNames.join(', ')})`,
    );
    const indexKeyLines = Object.entries(table.indexKeyColumnNames).map(
        ([keyNumber, columnNames]) => `KEY idx${keyNumber} (${columnNames.join(', ')})`,
    );
    const definitions = [
        ...columnLines,
        `PRIMARY KEY (${table.primaryKeyColumnName})`,
        ...uniqueKeyLines,
        ...indexKeyLines,
    ];

    return [
        `CREATE TABLE ${table.schema}.${table.name} (`,
        definitions.map((definition) => INDENT + definition).join(',\n'),
        `) COMMENT = '${escapeString(table.comment)}' AUTO_INCREMENT = 1`,
        ';',
    ].join('\n');
};
