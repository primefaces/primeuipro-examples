import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { Lock } from '@primeicons/angular/lock';
import { TASKBOARD_SWIMLANE_COLUMN_HEADER_CONTEXT, type TaskBoardColumnModel, type TaskBoardSwimlaneColumnHeaderContext } from '@primeui/angular-taskboard';

const EMPTY_COLUMN: TaskBoardColumnModel = { id: '', label: '' };

@Component({
    selector: 'p-taskboard-swimlane-column-header-ui',
    imports: [Lock],
    standalone: true,
    template: `
        <div class="flex items-center gap-2 px-2 py-3 text-sm">
            <span class="truncate font-semibold text-surface-700 dark:text-surface-300">{{ resolvedColumn().label }}</span>
            @if (resolvedColumn().locked) {
                <span class="inline-flex size-4 shrink-0 items-center justify-center text-surface-400 dark:text-surface-500" role="img" aria-label="Locked column" title="Locked column">
                    <svg data-p-icon="lock" [size]="12" aria-hidden="true"></svg>
                </span>
            }
            <span class="min-w-5 shrink-0 rounded-full bg-surface-200 px-1.5 py-0.5 text-center text-xs font-medium text-surface-500 dark:bg-surface-700">{{ resolvedTaskCount() }}</span>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'contents',
        'data-scope': 'taskboard',
        'data-part': 'swimlane-column-header-ui'
    },
    exportAs: 'pTaskBoardSwimlaneColumnHeaderUI'
})
export class TaskBoardSwimlaneColumnHeaderUI {
    readonly column = input<TaskBoardColumnModel | undefined>(undefined);
    readonly taskCount = input<number | undefined>(undefined);
    private readonly context = inject(TASKBOARD_SWIMLANE_COLUMN_HEADER_CONTEXT, { optional: true }) as TaskBoardSwimlaneColumnHeaderContext | null;

    readonly resolvedColumn = computed(() => this.column() ?? this.context?.column() ?? EMPTY_COLUMN);
    readonly resolvedTaskCount = computed(() => this.taskCount() ?? this.context?.itemCount() ?? 0);
}
