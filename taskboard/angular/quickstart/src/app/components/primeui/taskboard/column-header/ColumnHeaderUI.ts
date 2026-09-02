import { booleanAttribute, ChangeDetectionStrategy, Component, computed, contentChild, Directive, inject, input, ViewEncapsulation } from '@angular/core';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { Lock } from '@primeicons/angular/lock';
import { TASKBOARD_COLUMN_CONTEXT, type TaskBoardColumnContext, type TaskBoardColumnModel } from '@primeui/angular-taskboard';
import { Tag } from 'primeng/tag';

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
    imports: [ChevronDown, ChevronRight, Lock, Tag],
    standalone: true,
    template: `
        @if (!resolvedIsCollapsed()) {
            <div class="taskboard-column-header-left">
                <span class="taskboard-column-header-title">{{ resolvedColumn().label }}</span>
                @if (resolvedColumn().locked) {
                    <span class="taskboard-column-header-lock" role="img" aria-label="Locked column" title="Locked column">
                        <svg data-p-icon="lock" [size]="12" aria-hidden="true"></svg>
                    </span>
                }
                <p-tag [value]="String(resolvedTaskCount())" [rounded]="true" severity="secondary" />
                @if ((showMetadata() && headerBadges().length) || customMetadata()) {
                    <div class="taskboard-column-header-meta-group" aria-label="Column metadata">
                        @if (showMetadata()) {
                            @for (badge of headerBadges(); track badge.key) {
                                <span class="taskboard-column-header-meta" [class]="'taskboard-column-header-meta taskboard-column-header-meta--' + badge.tone" [title]="badge.title">{{ badge.label }}</span>
                            }
                        }
                        <ng-content select="[taskboardColumnHeaderMeta]" />
                    </div>
                }
            </div>
        }
        @if (collapsible() || resolvedIsCollapsed()) {
            <button
                type="button"
                class="taskboard-column-header-collapse-toggle"
                [attr.aria-label]="(resolvedIsCollapsed() ? 'Expand ' : 'Collapse ') + resolvedColumn().label + ' column'"
                [disabled]="!collapsible() || !resolvedToggleCollapse()"
                (pointerdown)="stopPropagation($event)"
                (click)="invokeToggle($event)"
            >
                @if (resolvedIsCollapsed()) {
                    <svg class="taskboard-column-header-chevron" data-p-icon="chevron-right" [size]="12" aria-hidden="true"></svg>
                } @else {
                    <svg class="taskboard-column-header-chevron" data-p-icon="chevron-down" [size]="12" aria-hidden="true"></svg>
                }
            </button>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'taskboard-column-header-content',
        'data-scope': 'taskboard',
        'data-part': 'column-header-ui',
        '[class.taskboard-column-header-content--collapsed]': 'resolvedIsCollapsed()'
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

    readonly String = String;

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
