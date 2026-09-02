import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { Lock } from '@primeicons/angular/lock';
import { TASKBOARD_SWIMLANE_COLUMN_HEADER_CONTEXT, type TaskBoardColumnModel, type TaskBoardSwimlaneColumnHeaderContext } from '@primeui/angular-taskboard';
import { Tag } from 'primeng/tag';

const EMPTY_COLUMN: TaskBoardColumnModel = { id: '', label: '' };

@Component({
    selector: 'p-taskboard-swimlane-column-header-ui',
    imports: [Lock, Tag],
    standalone: true,
    template: `
        <span class="taskboard-swimlane-column-header-title">{{ resolvedColumn().label }}</span>
        @if (resolvedColumn().locked) {
            <span class="taskboard-swimlane-column-header-lock" role="img" aria-label="Locked column" title="Locked column">
                <svg data-p-icon="lock" [size]="12" aria-hidden="true"></svg>
            </span>
        }
        <p-tag [value]="String(resolvedTaskCount())" [rounded]="true" severity="secondary" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'taskboard-swimlane-column-header',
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
    readonly String = String;
}
