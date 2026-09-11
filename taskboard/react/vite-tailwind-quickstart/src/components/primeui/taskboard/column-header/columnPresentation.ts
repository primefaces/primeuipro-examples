import type { TaskBoardColumnModel } from '@primeui/react-taskboard';

export type HeaderBadge = {
    key: string;
    label: string;
    tone: 'neutral' | 'warning' | 'danger' | 'info';
    title: string;
};

function formatFieldLabel(field: string): string {
    const knownLabels: Record<string, string> = {
        assignee: 'assignee',
        assignees: 'members',
        dueDate: 'date',
        priority: 'priority',
        tags: 'labels',
        description: 'description',
        title: 'title'
    };

    return (
        knownLabels[field] ??
        field
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/[-_]+/g, ' ')
            .toLowerCase()
    );
}

export function columnBadges(column: TaskBoardColumnModel, itemCount: number): HeaderBadge[] {
    const badges: HeaderBadge[] = [];

    if (typeof column.wipLimit === 'number' && column.wipLimit > 0) {
        badges.push({
            key: 'wip',
            label: `WIP ${itemCount}/${column.wipLimit}`,
            tone: itemCount >= column.wipLimit ? 'danger' : itemCount >= column.wipLimit - 1 ? 'warning' : 'neutral',
            title: `Work in progress limit: ${itemCount} of ${column.wipLimit}`
        });
    }

    if (column.requiredFields?.length) {
        badges.push({
            key: 'required-fields',
            label: 'Required',
            tone: 'warning',
            title: `Cards must include ${column.requiredFields.map(formatFieldLabel).join(', ')} before entering this column`
        });
    }

    if (column.confirmOnEnter) {
        badges.push({
            key: 'confirm',
            label: 'Confirm',
            tone: 'info',
            title: 'Moving cards into this column asks for confirmation'
        });
    }

    return badges;
}
