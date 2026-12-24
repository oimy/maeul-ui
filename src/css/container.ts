const addPrefixToClassName = (prefix: string, className: string) => {
    return className
        .split(' ')
        .map((name) => prefix + ':' + name)
        .join(' ');
};

export const sm = (...classNames: string[]) => classNames.map((names) => addPrefixToClassName('sm', names)).join(' ');

export const md = (...classNames: string[]) => classNames.map((names) => addPrefixToClassName('md', names)).join(' ');

export const lg = (...classNames: string[]) => classNames.map((names) => addPrefixToClassName('lg', names)).join(' ');

export const xl = (...classNames: string[]) => classNames.map((names) => addPrefixToClassName('xl', names)).join(' ');

export const xl2 = (...classNames: string[]) => classNames.map((names) => addPrefixToClassName('2xl', names)).join(' ');

export const max_sm = (...classNames: string[]) =>
    classNames.map((names) => addPrefixToClassName('max-sm', names)).join(' ');

export const max_md = (...classNames: string[]) =>
    classNames.map((names) => addPrefixToClassName('max-md', names)).join(' ');

export const max_lg = (...classNames: string[]) =>
    classNames.map((names) => addPrefixToClassName('max-lg', names)).join(' ');

export const max_xl = (...classNames: string[]) =>
    classNames.map((names) => addPrefixToClassName('max-xl', names)).join(' ');

export const max_xl2 = (...classNames: string[]) =>
    classNames.map((names) => addPrefixToClassName('max-2xl', names)).join(' ');
