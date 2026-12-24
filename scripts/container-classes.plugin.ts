import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import * as container from '../src/css/container.ts';

const SOURCE_DIRECTORY = resolve(import.meta.dirname, '../src');
const ENTRY_CSS_PATH = join(SOURCE_DIRECTORY, 'css/index.css');
const CLASS_LIST_PATH = resolve(import.meta.dirname, '../node_modules/.cache/container-classes.txt');

// md('w-50', 'hover:underline')처럼 따옴표 문자열만 넘긴 호출을 찾습니다. 변수나 삼항연산자를 넘기면 찾지 못합니다.
const CONTAINER_CALL_PATTERN = new RegExp(
    String.raw`\b(${Object.keys(container).join('|')})\(((?:\s*(?:'[^']*'|"[^"]*")\s*,?)+)\s*\)`,
    'g',
);

function collectContainerClasses() {
    const classNames = new Set<string>();

    for (const filePath of readdirSync(SOURCE_DIRECTORY, { recursive: true, encoding: 'utf8' })) {
        if (!/\.tsx?$/.test(filePath)) continue;

        const source = readFileSync(join(SOURCE_DIRECTORY, filePath), 'utf8');
        for (const [, functionName, argumentsSource] of source.matchAll(CONTAINER_CALL_PATTERN)) {
            const addPrefix = container[functionName as keyof typeof container];
            const literals = [...argumentsSource.matchAll(/'([^']*)'|"([^"]*)"/g)];
            const prefixedNames = addPrefix(...literals.map((literal) => literal[1] ?? literal[2]));
            prefixedNames.split(' ').forEach((className) => classNames.add(className));
        }
    }

    return [...classNames].sort().join('\n');
}

function readClassList() {
    try {
        return readFileSync(CLASS_LIST_PATH, 'utf8');
    } catch {
        return undefined;
    }
}

// Tailwind는 소스에 적힌 글자만 읽어 md('w-50')에서 'md:w-50'을 알아내지 못합니다.
// 완성된 이름을 파일로 적어 두면, index.css의 @source가 읽어 스타일을 만듭니다.
export default function containerClasses(): Plugin {
    return {
        name: 'container-classes',
        enforce: 'pre',
        // tsx가 바뀌면 Tailwind가 index.css를 다시 처리하므로, 개발 중에도 목록이 함께 갱신됩니다.
        transform(_code, id) {
            if (id.split('?')[0] !== ENTRY_CSS_PATH) return;

            const classList = collectContainerClasses();
            if (classList === readClassList()) return;
            mkdirSync(dirname(CLASS_LIST_PATH), { recursive: true });
            writeFileSync(CLASS_LIST_PATH, classList);
        },
    };
}
