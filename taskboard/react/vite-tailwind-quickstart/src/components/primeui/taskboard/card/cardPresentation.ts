import type { CSSProperties } from 'react';
import type { TaskBoardTask } from '@primeui/react-taskboard';

export type ChipTone = {
    background: string;
    color: string;
    label?: string;
};

const avatarColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#0ea5e9', '#10b981', '#f43f5e', '#a855f7'];

function chipTone(lightBackground: string, lightColor: string, darkBackground: string, darkColor: string, label?: string): ChipTone {
    return {
        background: `light-dark(${lightBackground}, ${darkBackground})`,
        color: `light-dark(${lightColor}, ${darkColor})`,
        label
    };
}

const tagTones: Record<string, ChipTone> = {
    frontend: chipTone('#dbeafe', '#1e40af', 'color-mix(in srgb, #3b82f6 24%, transparent)', '#bfdbfe'),
    backend: chipTone('#dcfce7', '#166534', 'color-mix(in srgb, #22c55e 22%, transparent)', '#bbf7d0'),
    design: chipTone('#fce7f3', '#9d174d', 'color-mix(in srgb, #ec4899 22%, transparent)', '#fbcfe8'),
    devops: chipTone('#e0e7ff', '#3730a3', 'color-mix(in srgb, #6366f1 24%, transparent)', '#c7d2fe'),
    security: chipTone('#fef3c7', '#92400e', 'color-mix(in srgb, #f59e0b 24%, transparent)', '#fde68a'),
    api: chipTone('#cffafe', '#155e75', 'color-mix(in srgb, #06b6d4 22%, transparent)', '#a5f3fc'),
    mobile: chipTone('#f3e8ff', '#6b21a8', 'color-mix(in srgb, #a855f7 24%, transparent)', '#e9d5ff'),
    testing: chipTone('#fef9c3', '#854d0e', 'color-mix(in srgb, #eab308 24%, transparent)', '#fef08a'),
    feature: chipTone('#d1fae5', '#065f46', 'color-mix(in srgb, #10b981 22%, transparent)', '#a7f3d0'),
    bugfix: chipTone('#fee2e2', '#991b1b', 'color-mix(in srgb, #ef4444 22%, transparent)', '#fecaca')
};

const priorityTones: Record<string, ChipTone> = {
    critical: chipTone('#fecaca', '#991b1b', 'color-mix(in srgb, #ef4444 24%, transparent)', '#fecaca', 'P1'),
    high: chipTone('#fed7aa', '#9a3412', 'color-mix(in srgb, #f97316 24%, transparent)', '#fed7aa', 'P2'),
    medium: chipTone('#bfdbfe', '#1e40af', 'color-mix(in srgb, #3b82f6 24%, transparent)', '#bfdbfe', 'P3'),
    low: chipTone('#e2e8f0', '#475569', 'color-mix(in srgb, #94a3b8 20%, transparent)', '#e2e8f0', 'P4')
};

export function asTask(item: unknown): TaskBoardTask {
    return (item ?? {}) as TaskBoardTask;
}

export function assignees(task: TaskBoardTask): string[] {
    return task.assignees ?? (task.assignee ? [task.assignee] : []);
}

export function completedSubtasks(task: TaskBoardTask): number {
    return task.subtasks?.filter((subtask) => subtask.completed).length ?? 0;
}

export function initials(name: string): string {
    return name
        .split(' ')
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

export function avatarColor(name: string): string {
    let hash = 0;

    for (let index = 0; index < name.length; index++) hash = name.charCodeAt(index) + ((hash << 5) - hash);

    return avatarColors[Math.abs(hash) % avatarColors.length]!;
}

export function tagTone(tag: string): ChipTone {
    return tagTones[tag] ?? chipTone('#f1f5f9', '#475569', 'color-mix(in srgb, #94a3b8 18%, transparent)', '#e2e8f0');
}

export function priorityTone(priority: string): ChipTone {
    return priorityTones[priority] ?? chipTone('#e2e8f0', '#475569', 'color-mix(in srgb, #94a3b8 20%, transparent)', '#e2e8f0', priority);
}

export function isOverdue(date: Date | string): boolean {
    return new Date(date).getTime() < Date.now();
}

export function formatDate(date: Date | string): string {
    const resolved = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00`) : new Date(date);
    const now = new Date();
    // Compare local calendar dates through UTC ordinals so daylight-saving days remain one day apart.
    const calendarDay = (value: Date) => Date.UTC(value.getFullYear(), value.getMonth(), value.getDate()) / 86_400_000;
    const difference = calendarDay(resolved) - calendarDay(now);

    if (difference < 0) return `${Math.abs(difference)}d ago`;

    if (difference === 0) return 'Today';

    if (difference === 1) return 'Tomorrow';

    return resolved.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function toneStyle(tone: ChipTone): CSSProperties {
    return { background: tone.background, color: tone.color };
}
