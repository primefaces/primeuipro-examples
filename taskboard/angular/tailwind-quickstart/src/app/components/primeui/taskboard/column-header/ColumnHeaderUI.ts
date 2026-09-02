import { booleanAttribute, ChangeDetectionStrategy, Component, computed, contentChild, Directive, inject, input, ViewEncapsulation } from '@angular/core';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Lock } from '@primeicons/angular/lock';
import { TASKBOARD_COLUMN_CONTEXT, type TaskBoardColumnContext, type TaskBoardColumnModel } from '@primeui/angular-taskboard';

type HeaderBadge = {
    key: string;
    label: string;
    tone: 'neutral' | 'warning' | 'danger' | 'info';
    title: string;
};

const EMPTY_COLUMN: TaskBoardColumnModel = { id: '', label: '' };

@Directive({
    selector: '[taskboardColumnHeaderMeta]',
    standalone: true
})
export class TaskBoardColumnHeaderMeta {}

@Component({
    selector: 'p-taskboard-column-header-ui',
    imports: [ChevronDown, ChevronRight, Lock],
    standalone: true,
    template: `
        @if (resolvedIsCollapsed()) {
            <div class="flex min-h-[var(--p-taskboard-column-header-min-height)] select-none items-center justify-center">
                <button
                    type="button"
                    class="inline-flex min-h-[var(--p-taskboard-column-header-min-height)] w-full items-center justify-center border-none bg-transparent p-0 text-surface-400 hover:bg-surface-100 hover:text-surface-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-default dark:hover:bg-surface-800 dark:hover:text-surface-100"
                    [attr.aria-label]="'Expand ' + resolvedColumn().label + ' column'"
                    [disabled]="!collapsible() || !resolvedToggleCollapse()"
                    (pointerdown)="stopPropagation($event)"
                    (click)="invokeToggle($event)"
                >
                    <svg data-p-icon="chevron-right" class="shrink-0" [size]="12" aria-hidden="true"></svg>
                </button>
            </div>
        } @else {
            <div class="flex min-h-[var(--p-taskboard-column-header-min-height)] min-w-0 flex-1 select-none items-center justify-between gap-2">
                <div class="flex min-w-0 flex-1 items-center gap-2">
                    <span class="truncate text-sm font-semibold text-surface-700 dark:text-surface-300">{{ resolvedColumn().label }}</span>
                    @if (resolvedColumn().locked) {
                        <span class="inline-flex size-4 shrink-0 items-center justify-center text-surface-400 dark:text-surface-500" role="img" aria-label="Locked column" title="Locked column">
                            <svg data-p-icon="lock" [size]="12" aria-hidden="true"></svg>
                        </span>
                    }
                    <span class="min-w-5 rounded-full bg-surface-200 px-1.5 py-0.5 text-center text-xs font-medium text-surface-500 dark:bg-surface-700">{{ resolvedTaskCount() }}</span>
                    @if ((showMetadata() && headerBadges().length) || customMetadata()) {
                        <div class="flex min-w-0 shrink-0 items-center gap-1 overflow-visible" aria-label="Column metadata">
                            @if (showMetadata()) {
                                @for (badge of headerBadges(); track badge.key) {
                                    <span class="inline-flex shrink-0 items-center rounded-full border px-1.5 py-0.5 text-[0.625rem] leading-none font-bold" [class]="badgeClass(badge.tone)" [title]="badge.title">
                                        {{ badge.label }}
                                    </span>
                                }
                            }
                            <ng-content select="[taskboardColumnHeaderMeta]" />
                        </div>
                    }
                </div>
                @if (collapsible()) {
                    <button
                        type="button"
                        class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-none bg-transparent p-0 text-surface-400 hover:bg-surface-100 hover:text-surface-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-default dark:hover:bg-surface-800 dark:hover:text-surface-100"
                        [attr.aria-label]="'Collapse ' + resolvedColumn().label + ' column'"
                        [disabled]="!resolvedToggleCollapse()"
                        (pointerdown)="stopPropagation($event)"
                        (click)="invokeToggle($event)"
                    >
                        <svg data-p-icon="chevron-down" class="shrink-0" [size]="12" aria-hidden="true"></svg>
                    </button>
                }
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'contents',
        'data-scope': 'taskboard',
        'data-part': 'column-header-ui'
    },
    exportAs: 'pTaskBoardColumnHeaderUI'
})
export class TaskBoardColumnHeaderUI {
    readonly column = input<TaskBoardColumnModel | undefined>(undefined);
    readonly taskCount = input<number | undefined>(undefined);
    readonly isCollapsed = input<boolean | undefined>(undefined);
    readonly toggleCollapse = input<(() => void) | undefined>(undefined);
    readonly collapsible = input(false, { transform: booleanAttribute });
    readonly showMetadata = input(true, { transform: booleanAttribute });
    readonly customMetadata = contentChild(TaskBoardColumnHeaderMeta);
    private readonly context = inject(TASKBOARD_COLUMN_CONTEXT, { optional: true }) as TaskBoardColumnContext | null;

    readonly resolvedColumn = computed(() => this.column() ?? this.context?.columnData() ?? EMPTY_COLUMN);
    readonly resolvedTaskCount = computed(() => this.taskCount() ?? this.context?.itemCount() ?? 0);
    readonly resolvedIsCollapsed = computed(() => this.isCollapsed() ?? this.context?.isCollapsed() ?? false);
    readonly resolvedToggleCollapse = computed<(() => void) | undefined>(() => this.toggleCollapse() ?? (this.context ? () => this.context!.toggleCollapse() : undefined));
    readonly headerBadges = computed<HeaderBadge[]>(() => {
        const column = this.resolvedColumn();
        const badges: HeaderBadge[] = [];

        if (typeof column.wipLimit === 'number' && column.wipLimit > 0) {
            const taskCount = this.resolvedTaskCount();
            const tone = taskCount >= column.wipLimit ? 'danger' : taskCount >= column.wipLimit - 1 ? 'warning' : 'neutral';

            badges.push({
                key: 'wip',
                label: `WIP ${taskCount}/${column.wipLimit}`,
                tone,
                title: `Work in progress limit: ${taskCount} of ${column.wipLimit}`
            });
        }

        if (column.requiredFields?.length) {
            badges.push({
                key: 'required-fields',
                label: 'Required',
                tone: 'warning',
                title: `Cards must include ${column.requiredFields.map((field) => this.formatFieldLabel(field)).join(', ')} before entering this column`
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
    });

    badgeClass(tone: HeaderBadge['tone']): string {
        const classes = {
            neutral: 'border-surface-200 bg-surface-100 text-surface-600 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-300',
            warning: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
            danger: 'border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200',
            info: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200'
        };

        return classes[tone];
    }

    stopPropagation(event: Event): void {
        event.stopPropagation();
    }

    invokeToggle(event: Event): void {
        event.stopPropagation();
        this.resolvedToggleCollapse()?.();
    }

    private formatFieldLabel(field: string): string {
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
}
