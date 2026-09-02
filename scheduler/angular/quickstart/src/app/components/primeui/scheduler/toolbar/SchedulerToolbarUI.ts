import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChevronLeft } from '@primeicons/angular/chevron-left';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { SCHEDULER_HEADER_CONTEXT, type SchedulerHeaderViewOption, type SchedulerText, type SchedulerViewType } from '@primeui/angular-scheduler';
import { Button, ButtonDirective } from 'primeng/button';
import { Select } from 'primeng/select';
import { inputFallback } from '../internal/input-fallback';

function getToolbarViewLabel(view: SchedulerViewType, text?: SchedulerText): string {
    const month = text?.month ?? 'Month';
    const week = text?.week ?? 'Week';
    const day = text?.day ?? 'Day';
    const year = text?.year ?? 'Year';
    const agenda = text?.agenda ?? 'Agenda';
    const timeline = text?.timeline ?? 'Timeline';
    const resources = text?.resources ?? 'Resources';
    const dateView = text?.dateView ?? 'Date';

    switch (view) {
        case 'month':
            return month;
        case 'week':
            return week;
        case 'day':
            return day;
        case 'year':
            return year;
        case 'agenda':
            return agenda;
        case 'timelineDay':
            return `${timeline} ${day}`;
        case 'timelineWeek':
            return `${timeline} ${week}`;
        case 'timelineMonth':
            return `${timeline} ${month}`;
        case 'timelineYear':
            return `${timeline} ${year}`;
        case 'resourceDay':
            return `${resources} ${day}`;
        case 'resourceWeek':
            return `${resources} ${week}`;
        case 'resourceMonth':
            return `${resources} ${month}`;
        case 'resourceTimelineDay':
            return `${resources} ${timeline} ${day}`;
        case 'resourceTimelineWeek':
            return `${resources} ${timeline} ${week}`;
        case 'resourceTimelineMonth':
            return `${resources} ${timeline} ${month}`;
        case 'dateDay':
            return `${dateView} ${day}`;
        case 'dateWeek':
            return `${dateView} ${week}`;
        case 'dateMonth':
            return `${dateView} ${month}`;
        default:
            return view;
    }
}

@Component({
    selector: 'p-scheduler-toolbar-ui',
    imports: [Button, ButtonDirective, ChevronLeft, ChevronRight, FormsModule, Select],
    standalone: true,
    template: `
        <div class="scheduler-toolbar-ui-layout">
            <div class="scheduler-toolbar-ui-nav" aria-label="Scheduler navigation">
                <button pButton type="button" class="scheduler-toolbar-ui-nav-button scheduler-toolbar-ui-prev" [text]="true" [rounded]="true" [iconOnly]="true" [attr.aria-label]="computedPrevAriaLabel()" (click)="goPrev()">
                    <svg data-p-icon="chevron-left" size="16" aria-hidden="true"></svg>
                </button>
                <button pButton type="button" class="scheduler-toolbar-ui-nav-button scheduler-toolbar-ui-next" [text]="true" [rounded]="true" [iconOnly]="true" [attr.aria-label]="computedNextAriaLabel()" (click)="goNext()">
                    <svg data-p-icon="chevron-right" size="16" aria-hidden="true"></svg>
                </button>
                <p-button class="scheduler-toolbar-ui-nav-button scheduler-toolbar-ui-today" [text]="true" [label]="computedTodayLabel()" [ariaLabel]="computedTodayLabel()" (onClick)="goToday()" />
            </div>
            <div class="scheduler-toolbar-ui-title">{{ computedTitle() }}</div>
            <div class="scheduler-toolbar-ui-actions">
                @if (hasViewSelector()) {
                    <p-select
                        class="scheduler-toolbar-ui-view-select"
                        [ngModel]="computedView()"
                        [options]="computedViewOptions()"
                        optionLabel="label"
                        optionValue="value"
                        [ariaLabel]="computedViewSelectorAriaLabel()"
                        (ngModelChange)="onChangeView($event)"
                    />
                } @else if (computedView()) {
                    <span class="scheduler-toolbar-ui-view-label">{{ viewLabel() }}</span>
                }
                <ng-content select="[schedulerToolbarAction]" />
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: { class: 'scheduler-toolbar-ui', 'data-slot': 'scheduler-toolbar-ui', '[attr.dir]': 'computedDir()' },
    exportAs: 'pSchedulerToolbarUI'
})
export class SchedulerToolbarUI {
    private readonly context = inject(SCHEDULER_HEADER_CONTEXT, { optional: true });
    readonly title = input<string | undefined>(undefined);
    readonly view = input<SchedulerViewType | undefined>(undefined);
    readonly viewOptions = input<SchedulerHeaderViewOption[] | undefined>(undefined);
    readonly todayLabel = input<string | undefined>(undefined);
    readonly prevAriaLabel = input<string | undefined>(undefined);
    readonly nextAriaLabel = input<string | undefined>(undefined);
    readonly viewSelectorAriaLabel = input<string | undefined>(undefined);
    readonly dir = input<'ltr' | 'rtl' | undefined>(undefined);
    readonly prev = input<(() => void) | undefined>(undefined);
    readonly next = input<(() => void) | undefined>(undefined);
    readonly today = input<(() => void) | undefined>(undefined);
    readonly changeView = input<((view: SchedulerViewType) => void) | undefined>(undefined);
    readonly computedTitle = computed(() => inputFallback(this.title(), this.context?.().title ?? ''));
    readonly computedView = computed(() => inputFallback(this.view(), this.context?.().view));
    readonly computedViewOptions = computed(() =>
        inputFallback(this.viewOptions(), this.context?.().viewOptions ?? []).map((option) => ({
            ...option,
            label: option.label && option.label !== option.value ? option.label : getToolbarViewLabel(option.value, this.context?.().text)
        }))
    );
    readonly computedTodayLabel = computed(() => inputFallback(this.todayLabel(), this.context?.().todayLabel ?? 'Today'));
    readonly computedPrevAriaLabel = computed(() => inputFallback(this.prevAriaLabel(), this.context?.().prevAriaLabel ?? 'Previous'));
    readonly computedNextAriaLabel = computed(() => inputFallback(this.nextAriaLabel(), this.context?.().nextAriaLabel ?? 'Next'));
    readonly computedViewSelectorAriaLabel = computed(() => inputFallback(this.viewSelectorAriaLabel(), this.context?.().viewSelectorAriaLabel ?? 'Select view'));
    readonly computedDir = computed(() => inputFallback(this.dir(), this.context?.().dir ?? 'ltr'));
    readonly hasViewSelector = computed(() => Boolean(this.computedView() && this.computedViewOptions().length > 1 && (this.changeView() || this.context?.().changeViewCallback || this.context?.().changeView)));
    readonly viewLabel = computed(() => {
        const view = this.computedView();

        return view ? (this.computedViewOptions().find((option) => option.value === view)?.label ?? getToolbarViewLabel(view, this.context?.().text)) : '';
    });

    goPrev(): void {
        (this.prev() ?? this.context?.().prevCallback ?? this.context?.().prev)?.();
    }

    goNext(): void {
        (this.next() ?? this.context?.().nextCallback ?? this.context?.().next)?.();
    }

    goToday(): void {
        (this.today() ?? this.context?.().todayCallback ?? this.context?.().today)?.();
    }

    onChangeView(view: SchedulerViewType | null | undefined): void {
        if (view) (this.changeView() ?? this.context?.().changeViewCallback ?? this.context?.().changeView)?.(view);
    }
}
