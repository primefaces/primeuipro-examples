import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { AlignLeft } from '@primeicons/angular/align-left';
import { Calendar } from '@primeicons/angular/calendar';
import { CheckSquare } from '@primeicons/angular/check-square';
import { TASKBOARD_CARD_CONTEXT, type TaskBoardCardContext, type TaskBoardItem, type TaskBoardTask } from '@primeui/angular-taskboard';
import { Avatar } from 'primeng/avatar';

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
    imports: [AlignLeft, Avatar, Calendar, CheckSquare],
    standalone: true,
    template: `
        @if (resolvedTask().tags?.length) {
            <div class="taskboard-card-advanced-tags">
                @for (tag of resolvedTask().tags; track tag) {
                    <span class="taskboard-card-advanced-tag" [style.background]="getTagTone(tag).bg" [style.color]="getTagTone(tag).fg">{{ tag }}</span>
                }
            </div>
        }

        <span class="taskboard-card-advanced-title">{{ resolvedTask().title }}</span>

        @if (hasBadges()) {
            <div class="taskboard-card-advanced-badges">
                @if (resolvedTask().priority) {
                    <span class="taskboard-card-advanced-priority" [style.background]="getPriority(resolvedTask().priority!).bg" [style.color]="getPriority(resolvedTask().priority!).fg">
                        {{ getPriority(resolvedTask().priority!).label }}
                    </span>
                }
                @if (resolvedTask().subtasks?.length) {
                    <span class="taskboard-card-advanced-subtasks">
                        <svg data-p-icon="check-square" [size]="10" aria-hidden="true"></svg>
                        {{ completedSubtasks() }}/{{ resolvedTask().subtasks?.length }}
                    </span>
                }
                @if (resolvedTask().description) {
                    <span class="taskboard-card-advanced-desc-icon" title="Has description">
                        <svg data-p-icon="align-left" [size]="10" aria-hidden="true"></svg>
                    </span>
                }
                @if (resolvedTask().dueDate) {
                    <span class="taskboard-card-advanced-due" [class.taskboard-card-advanced-due-overdue]="isOverdue(resolvedTask().dueDate!)">
                        <svg data-p-icon="calendar" [size]="10" aria-hidden="true"></svg>
                        {{ formatDate(resolvedTask().dueDate!) }}
                    </span>
                }
            </div>
        }

        @if (primaryAssignee()) {
            <p-avatar [label]="getInitials(primaryAssignee())" shape="circle" class="taskboard-card-advanced-avatar" [style.background]="getAvatarColor(primaryAssignee())" [style.color]="'#fff'" [ariaLabel]="primaryAssignee()" />
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'taskboard-card-advanced',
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
