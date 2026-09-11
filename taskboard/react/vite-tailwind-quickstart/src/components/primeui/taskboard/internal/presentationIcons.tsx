import { Lock } from '@primeicons/react/lock';
import { ChevronRight } from '@primeicons/react/chevron-right';
import { ChevronDown } from '@primeicons/react/chevron-down';
import type { ReactElement } from 'react';

export function LockIcon(): ReactElement {
    return <Lock aria-hidden="true" size={12} />;
}

export function ChevronIcon({ collapsed = false }: { collapsed?: boolean }): ReactElement {
    const Icon = collapsed ? ChevronRight : ChevronDown;

    return <Icon aria-hidden="true" size={12} />;
}
