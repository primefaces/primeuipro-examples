import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { TASKBOARD_SWIMLANE_HEADER_CONTEXT, type TaskBoardSwimlane, type TaskBoardSwimlaneHeaderContext } from '@primeui/angular-taskboard';

const EMPTY_SWIMLANE: TaskBoardSwimlane = { id: '', label: '' };

@Component({
    selector: 'p-taskboard-swimlane-header-ui',
    imports: [ChevronDown],
    standalone: true,
    template: `
        <div class="flex min-w-0 flex-1 select-none items-center gap-2">
            <button
                type="button"
                class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-none bg-transparent p-0 text-surface-400 hover:bg-surface-100 hover:text-surface-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-default dark:hover:bg-surface-800 dark:hover:text-surface-100"
                [attr.aria-label]="(resolvedIsCollapsed() ? 'Expand ' : 'Collapse ') + resolvedSwimlane().label + ' swimlane'"
                [disabled]="!resolvedToggleCollapse()"
                (pointerdown)="stopPropagation($event)"
                (click)="invokeToggle($event)"
            >
                <svg data-p-icon="chevron-down" class="shrink-0 transition-transform duration-200" [style.transform]="resolvedIsCollapsed() ? 'rotate(-90deg)' : null" [size]="12" aria-hidden="true"></svg>
            </button>
            <span class="flex-1 truncate text-sm font-semibold text-surface-700 dark:text-surface-300">{{ resolvedSwimlane().label }}</span>
            <span class="min-w-5 shrink-0 rounded-full bg-surface-200 px-1.5 py-0.5 text-center text-xs font-medium text-surface-500 dark:bg-surface-700">{{ resolvedTaskCount() }}</span>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'contents',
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

    stopPropagation(event: Event): void {
        event.stopPropagation();
    }

    invokeToggle(event: Event): void {
        event.stopPropagation();
        this.resolvedToggleCollapse()?.();
    }
}
