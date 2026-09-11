import type { CSSProperties, HTMLAttributes } from 'react';

export type DivProps = Omit<HTMLAttributes<HTMLDivElement>, 'resource' | 'title'>;
export type StyleVars = CSSProperties & Record<string, string | number | undefined>;
