import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { TASKBOARD_SWIMLANE_HEADER_CONTEXT, type TaskBoardSwimlane, type TaskBoardSwimlaneHeaderContext } from '@primeui/angular-taskboard';
import { Tag } from 'primeng/tag';

const EMPTY_SWIMLANE: TaskBoardSwimlane = { id: '', label: '' };

@Component({
    selector: 'p-taskboard-swimlane-header-ui',
    imports: [ChevronDown, Tag],
    standalone: true,
    template: `
        <button
            type="button"
            class="taskboard-swimlane-header-collapse-toggle"
            [attr.aria-label]="(resolvedIsCollapsed() ? 'Expand ' : 'Collapse ') + resolvedSwimlane().label + ' swimlane'"
            [disabled]="!resolvedToggleCollapse()"
            (pointerdown)="stopPropagation($event)"
            (click)="invokeToggle($event)"
        >
            <svg data-p-icon="chevron-down" class="taskboard-swimlane-header-chevron" [class.taskboard-swimlane-header-chevron-collapsed]="resolvedIsCollapsed()" [size]="12" aria-hidden="true"></svg>
        </button>
        <span class="taskboard-swimlane-header-title">{{ resolvedSwimlane().label }}</span>
        <p-tag [value]="String(resolvedTaskCount())" [rounded]="true" severity="secondary" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'taskboard-swimlane-header-content',
        'data-scope': 'taskboard',
        'data-part': 'swimlane-header-ui'
    },
    exportAs: 'pTaskBoardSwimlaneHeaderUI'
})
export class TaskBoardSwimlaneHeaderUI {
    readonly swimlane = input<TaskBoardSwimlane | undefined>(undefined);
    readonly taskCount = input<number | undefined>(undefined);
    readonly isCollapsed = input<boolean | undefined>(undefined);
    readonly toggleCollapse = input<(() => void) | undefined>(undefined);
    private readonly context = inject(TASKBOARD_SWIMLANE_HEADER_CONTEXT, { optional: true }) as TaskBoardSwimlaneHeaderContext | null;

    readonly resolvedSwimlane = computed(() => this.swimlane() ?? this.context?.swimlane() ?? EMPTY_SWIMLANE);
    readonly resolvedTaskCount = computed(() => this.taskCount() ?? this.context?.itemCount() ?? 0);
    readonly resolvedIsCollapsed = computed(() => this.isCollapsed() ?? this.context?.isCollapsed() ?? false);
    readonly resolvedToggleCollapse = computed<(() => void) | undefined>(() => this.toggleCollapse() ?? (this.context ? () => this.context!.toggleCollapse() : undefined));
    readonly String = String;

    stopPropagation(event: Event): void {
        event.stopPropagation();
    }

    invokeToggle(event: Event): void {
        event.stopPropagation();
        this.resolvedToggleCollapse()?.();
    }
}
