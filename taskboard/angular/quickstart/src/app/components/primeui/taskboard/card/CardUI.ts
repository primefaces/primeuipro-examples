import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { TASKBOARD_CARD_CONTEXT, type TaskBoardCardContext, type TaskBoardItem, type TaskBoardTask } from '@primeui/angular-taskboard';
import { Avatar } from 'primeng/avatar';
import { Tag } from 'primeng/tag';

const EMPTY_TASK: TaskBoardTask = {};

@Component({
    selector: 'p-taskboard-card-ui',
    imports: [Avatar, Tag],
    standalone: true,
    template: `
        <span class="taskboard-card-title">{{ resolvedTask().title }}</span>
        @if (resolvedTask().description) {
            <p class="taskboard-card-description">{{ resolvedTask().description }}</p>
        }
        @if (resolvedTask().tags?.length) {
            <div class="taskboard-card-tags">
                @for (tag of resolvedTask().tags; track tag) {
                    <p-tag [value]="tag" severity="secondary" />
                }
            </div>
        }
        @if (resolvedTask().progress != null) {
            <div class="taskboard-card-progress">
                <div class="taskboard-card-progress-track">
                    <div class="taskboard-card-progress-fill" [style.width.%]="resolvedTask().progress"></div>
                </div>
                <span class="taskboard-card-progress-label">{{ resolvedTask().progress }}%</span>
            </div>
        }
        <div class="taskboard-card-footer">
            @if (assignees().length) {
                <div class="taskboard-card-assignees">
                    @for (name of assignees(); track $index) {
                        <p-avatar [label]="getInitials(name)" shape="circle" [ariaLabel]="name" />
                    }
                </div>
            }
            @if (resolvedTask().subtasks?.length) {
                <span class="taskboard-card-subtask-count">{{ completedSubtasks() }}/{{ resolvedTask().subtasks?.length }}</span>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'taskboard-card',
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
