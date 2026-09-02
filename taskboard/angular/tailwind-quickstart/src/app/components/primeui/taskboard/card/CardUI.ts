import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { TASKBOARD_CARD_CONTEXT, type TaskBoardCardContext, type TaskBoardItem, type TaskBoardTask } from '@primeui/angular-taskboard';

const EMPTY_TASK: TaskBoardTask = {};

@Component({
    selector: 'p-taskboard-card-ui',
    standalone: true,
    template: `
        <div class="flex cursor-pointer flex-col gap-2 rounded-lg border border-surface-200 bg-white p-3 transition-shadow hover:shadow-md dark:border-surface-700 dark:bg-surface-800">
            <span class="text-sm font-semibold leading-snug text-surface-900 dark:text-surface-100">{{ resolvedTask().title }}</span>
            @if (resolvedTask().description) {
                <p class="m-0 line-clamp-2 text-xs text-surface-500 dark:text-surface-400">{{ resolvedTask().description }}</p>
            }
            @if (resolvedTask().tags?.length) {
                <div class="flex flex-wrap gap-1">
                    @for (tag of resolvedTask().tags; track tag) {
                        <span class="rounded bg-surface-100 px-1.5 py-0.5 text-xs text-surface-600 dark:bg-surface-700 dark:text-surface-300">{{ tag }}</span>
                    }
                </div>
            }
            @if (resolvedTask().progress != null) {
                <div class="flex items-center gap-1.5">
                    <div class="h-1 flex-1 overflow-hidden rounded-full bg-surface-200 dark:bg-surface-700">
                        <div class="h-full rounded-full bg-primary transition-all" [style.width.%]="resolvedTask().progress"></div>
                    </div>
                    <span class="text-xs text-surface-400">{{ resolvedTask().progress }}%</span>
                </div>
            }
            <div class="mt-auto flex items-center justify-between">
                @if (assignees().length) {
                    <div class="flex items-center -space-x-1.5">
                        @for (name of assignees(); track name) {
                            <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary/10 text-[0.6rem] font-semibold text-primary dark:border-surface-800" [attr.aria-label]="name">
                                {{ getInitials(name) }}
                            </span>
                        }
                    </div>
                }
                @if (resolvedTask().subtasks?.length) {
                    <span class="text-xs text-surface-400">{{ completedSubtasks() }}/{{ resolvedTask().subtasks?.length }}</span>
                }
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'contents',
        'data-scope': 'taskboard',
        'data-part': 'card-ui'
    },
    exportAs: 'pTaskBoardCardUI'
})
export class TaskBoardCardUI {
    readonly task = input<TaskBoardItem | undefined>(undefined);
    private readonly context = inject(TASKBOARD_CARD_CONTEXT, { optional: true }) as TaskBoardCardContext | null;

    readonly resolvedTask = computed<TaskBoardTask>(() => (this.task() ?? this.context?.item() ?? EMPTY_TASK) as TaskBoardTask);
    readonly assignees = computed(() => this.resolvedTask().assignees ?? (this.resolvedTask().assignee ? [this.resolvedTask().assignee!] : []));
    readonly completedSubtasks = computed(() => this.resolvedTask().subtasks?.filter((subtask) => subtask.completed).length ?? 0);

    getInitials(name: string): string {
        return name
            .split(' ')
            .map((part) => part.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }
}
