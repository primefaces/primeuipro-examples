import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { Calendar } from '@primeicons/angular/calendar';
import { CheckSquare } from '@primeicons/angular/check-square';
import { TASKBOARD_CARD_CONTEXT, type TaskBoardCardContext, type TaskBoardItem, type TaskBoardTask } from '@primeui/angular-taskboard';

type ChipTone = {
    bg: string;
    fg: string;
    label?: string;
};

const EMPTY_TASK: TaskBoardTask = {};
const AVATAR_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#0ea5e9', '#10b981', '#f43f5e', '#a855f7'];

function chipTone(lightBg: string, lightFg: string, darkBg: string, darkFg: string, label?: string): ChipTone {
    return {
        bg: `light-dark(${lightBg}, ${darkBg})`,
        fg: `light-dark(${lightFg}, ${darkFg})`,
        label
    };
}

const TAG_COLORS: Record<string, ChipTone> = {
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

const PRIORITIES: Record<string, ChipTone> = {
    critical: chipTone('#fecaca', '#991b1b', 'color-mix(in srgb, #ef4444 24%, transparent)', '#fecaca', 'P1'),
    high: chipTone('#fed7aa', '#9a3412', 'color-mix(in srgb, #f97316 24%, transparent)', '#fed7aa', 'P2'),
    medium: chipTone('#bfdbfe', '#1e40af', 'color-mix(in srgb, #3b82f6 24%, transparent)', '#bfdbfe', 'P3'),
    low: chipTone('#e2e8f0', '#475569', 'color-mix(in srgb, #94a3b8 20%, transparent)', '#e2e8f0', 'P4')
};

@Component({
    selector: 'p-taskboard-card-advanced-ui',
    imports: [AlignLeft, Calendar, CheckSquare],
    standalone: true,
    template: `
        <div data-part="card-surface" class="relative flex min-h-14 cursor-pointer flex-col gap-2 rounded-lg border border-surface-200 bg-surface-0 p-3 transition-colors hover:border-primary/40 dark:border-surface-700 dark:bg-surface-800">
            @if (resolvedTask().tags?.length) {
                <div data-part="card-tags" class="flex flex-wrap gap-1">
                    @for (tag of resolvedTask().tags; track tag) {
                        <span data-part="card-tag" class="rounded-sm px-1.5 py-0.5 text-[0.6rem] font-semibold" [style.background]="getTagTone(tag).bg" [style.color]="getTagTone(tag).fg">{{ tag }}</span>
                    }
                </div>
            }

            <span data-part="card-title" class="pr-8 text-sm font-semibold leading-snug text-surface-900 dark:text-surface-100">{{ resolvedTask().title }}</span>

            @if (hasBadges()) {
                <div data-part="card-meta" class="mt-auto flex flex-wrap items-center gap-2">
                    @if (resolvedTask().priority) {
                        <span data-part="card-priority" class="rounded px-1.5 py-0.5 text-[0.6rem] font-bold" [style.background]="getPriority(resolvedTask().priority!).bg" [style.color]="getPriority(resolvedTask().priority!).fg">
                            {{ getPriority(resolvedTask().priority!).label }}
                        </span>
                    }
                    @if (resolvedTask().subtasks?.length) {
                        <span data-part="card-subtasks" class="flex items-center gap-1 text-xs text-surface-500">
                            <svg data-p-icon="check-square" size="10" aria-hidden="true"></svg>
                            {{ completedSubtasks() }}/{{ resolvedTask().subtasks?.length }}
                        </span>
                    }
                    @if (resolvedTask().description) {
                        <span data-part="card-description" class="flex items-center text-surface-400" title="Has description">
                            <svg data-p-icon="align-left" size="10" aria-hidden="true"></svg>
                        </span>
                    }
                    @if (resolvedTask().dueDate) {
                        <span data-part="card-due-date" class="flex items-center gap-1 text-xs" [class.text-red-500]="isOverdue(resolvedTask().dueDate!)" [class.text-surface-500]="!isOverdue(resolvedTask().dueDate!)">
                            <svg data-p-icon="calendar" size="10" aria-hidden="true"></svg>
                            {{ formatDate(resolvedTask().dueDate!) }}
                        </span>
                    }
                </div>
            }

            @if (primaryAssignee()) {
                <span
                    data-part="card-assignee"
                    class="absolute right-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-full text-[0.6rem] font-semibold text-white"
                    [style.background]="getAvatarColor(primaryAssignee())"
                    [attr.aria-label]="primaryAssignee()"
                >
                    {{ getInitials(primaryAssignee()) }}
                </span>
            }
        </div>
    `,
    styles: [
        `
            [data-part='card-advanced-ui'] {
                color-scheme: light;
            }

            .p-dark [data-part='card-advanced-ui'] {
                color-scheme: dark;
            }
        `
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'contents',
        'data-scope': 'taskboard',
        'data-part': 'card-advanced-ui'
    },
    exportAs: 'pTaskBoardCardAdvancedUI'
})
export class TaskBoardCardAdvancedUI {
    readonly task = input<TaskBoardItem | undefined>(undefined);
    private readonly context = inject(TASKBOARD_CARD_CONTEXT, { optional: true }) as TaskBoardCardContext | null;

    readonly resolvedTask = computed<TaskBoardTask>(() => (this.task() ?? this.context?.item() ?? EMPTY_TASK) as TaskBoardTask);
    readonly primaryAssignee = computed(() => this.resolvedTask().assignees?.[0] ?? this.resolvedTask().assignee ?? '');
    readonly completedSubtasks = computed(() => this.resolvedTask().subtasks?.filter((subtask) => subtask.completed).length ?? 0);
    readonly hasBadges = computed(() => Boolean(this.resolvedTask().priority || this.resolvedTask().subtasks?.length || this.resolvedTask().description || this.resolvedTask().dueDate));

    getTagTone(tag: string): ChipTone {
        return TAG_COLORS[tag] ?? chipTone('#f1f5f9', '#475569', 'color-mix(in srgb, #94a3b8 18%, transparent)', '#e2e8f0');
    }

    getPriority(priority: string): ChipTone {
        return PRIORITIES[priority] ?? chipTone('#e2e8f0', '#475569', 'color-mix(in srgb, #94a3b8 20%, transparent)', '#e2e8f0', priority);
    }

    getAvatarColor(name: string): string {
        let hash = 0;

        for (let index = 0; index < name.length; index++) hash = name.charCodeAt(index) + ((hash << 5) - hash);

        return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]!;
    }

    getInitials(name: string): string {
        return name
            .split(' ')
            .map((part) => part.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }

    isOverdue(date: Date | string): boolean {
        return new Date(date) < new Date();
    }

    formatDate(date: Date | string): string {
        const resolvedDate = new Date(date);
        const now = new Date();
        const diff = Math.ceil((resolvedDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        if (diff < 0) return `${Math.abs(diff)}d ago`;

        if (diff === 0) return 'Today';

        if (diff === 1) return 'Tomorrow';

        return resolvedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
}
