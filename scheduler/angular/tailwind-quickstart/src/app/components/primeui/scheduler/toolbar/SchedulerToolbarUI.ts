import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Injector, input, OnDestroy, OnInit, signal, viewChildren, ViewEncapsulation } from '@angular/core';
import { Check } from '@primeicons/angular/check';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { ChevronLeft } from '@primeicons/angular/chevron-left';
import { ChevronRight } from '@primeicons/angular/chevron-right';
import { SCHEDULER_HEADER_CONTEXT, type SchedulerHeaderViewOption, type SchedulerViewType } from '@primeui/angular-scheduler';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-toolbar-ui',
    imports: [Check, ChevronDown, ChevronLeft, ChevronRight],
    standalone: true,
    template: `
        <div class="grid min-h-14 w-full min-w-0 grid-cols-[max-content_minmax(8rem,1fr)_minmax(10rem,18rem)] items-center gap-x-4 gap-y-3 max-[640px]:grid-cols-1">
            <div class="flex min-w-0 items-center justify-self-start gap-0.5 max-[640px]:w-full" aria-label="Scheduler navigation">
                <button
                    class="inline-flex size-8 items-center justify-center rounded-md border border-transparent text-primary transition hover:border-surface-200 hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:border-surface-700 dark:hover:bg-surface-800"
                    type="button"
                    [attr.aria-label]="prevAriaLabel()"
                    (click)="goPrev()"
                >
                    <svg data-p-icon="chevron-left" size="20" class="text-xl" aria-hidden="true"></svg>
                </button>
                <button
                    class="inline-flex size-8 items-center justify-center rounded-md border border-transparent text-primary transition hover:border-surface-200 hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:border-surface-700 dark:hover:bg-surface-800"
                    type="button"
                    [attr.aria-label]="nextAriaLabel()"
                    (click)="goNext()"
                >
                    <svg data-p-icon="chevron-right" size="20" class="text-xl" aria-hidden="true"></svg>
                </button>
                <button
                    class="inline-flex h-8 items-center rounded-md border border-transparent px-3 text-sm font-semibold text-primary transition hover:border-surface-200 hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary dark:hover:border-surface-700 dark:hover:bg-surface-800"
                    type="button"
                    (click)="goToday()"
                >
                    {{ computedTodayLabel() }}
                </button>
            </div>
            <div class="min-w-0 justify-self-center truncate text-center text-lg font-semibold leading-snug">{{ computedTitle() }}</div>
            <div class="flex w-full min-w-0 items-center justify-end justify-self-end gap-2 max-[640px]:justify-start">
                @if (hasViewSelector()) {
                    <div class="relative w-full min-w-0" (keydown)="onViewSelectKeydown($event)" (click)="$event.stopPropagation()">
                        <button
                            class="flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-md border border-surface-300 bg-white px-3 py-2 text-start text-sm text-surface-900 shadow-sm transition hover:border-surface-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-0 dark:hover:border-surface-600"
                            type="button"
                            role="combobox"
                            aria-haspopup="listbox"
                            [attr.aria-expanded]="viewSelectOpen() ? 'true' : 'false'"
                            [attr.aria-label]="viewSelectorAriaLabel()"
                            (click)="toggleViewSelect()"
                        >
                            <span class="min-w-0 flex-1 truncate">{{ viewLabel() }}</span>
                            <svg data-p-icon="chevron-down" class="size-3 shrink-0 text-surface-500 transition-transform dark:text-surface-400" [class.rotate-180]="viewSelectOpen()" aria-hidden="true"></svg>
                        </button>
                        @if (viewSelectOpen()) {
                            <div
                                class="absolute end-0 z-50 mt-1 max-h-64 w-full min-w-52 overflow-y-auto rounded-md border border-surface-200 bg-white p-1 shadow-lg shadow-surface-900/10 ring-1 ring-black/5 dark:border-surface-700 dark:bg-surface-900 dark:shadow-black/40 dark:ring-white/10"
                                role="listbox"
                                [attr.aria-label]="viewSelectorAriaLabel()"
                            >
                                @for (option of computedViewOptions(); track option.value; let index = $index) {
                                    <button
                                        #viewOption
                                        class="flex min-h-8 w-full min-w-0 items-center justify-between gap-2 rounded px-2.5 py-1.5 text-start text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
                                        [class]="viewOptionClass(option, index)"
                                        type="button"
                                        role="option"
                                        [disabled]="option.disabled"
                                        [attr.aria-selected]="option.value === computedView() ? 'true' : 'false'"
                                        (mouseenter)="activateViewOption(index)"
                                        (click)="selectViewOption(option)"
                                    >
                                        <span class="min-w-0 truncate">{{ option.label }}</span>
                                        @if (option.value === computedView()) {
                                            <svg data-p-icon="check" class="size-3 shrink-0" aria-hidden="true"></svg>
                                        }
                                    </button>
                                }
                            </div>
                        }
                    </div>
                } @else if (computedView()) {
                    <span class="inline-flex min-h-8 min-w-0 flex-1 items-center justify-end truncate px-1 text-end text-sm font-semibold text-surface-500 dark:text-surface-400 max-[640px]:justify-start max-[640px]:text-start">{{
                        viewLabel()
                    }}</span>
                }
                <ng-content select="[schedulerToolbarAction]" />
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'block w-full min-w-0 border-b border-surface-200 bg-white px-4 py-3.5 text-surface-950 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-0',
        'data-slot': 'scheduler-toolbar-ui',
        '[attr.dir]': 'computedDir()'
    },
    exportAs: 'pSchedulerToolbarUI'
})
export class SchedulerToolbarUI implements OnInit, OnDestroy {
    private readonly context = inject(SCHEDULER_HEADER_CONTEXT, { optional: true });
    private readonly host = inject(ElementRef<HTMLElement>);
    private readonly injector = inject(Injector);
    private readonly viewOptionElements = viewChildren<ElementRef<HTMLElement>>('viewOption');
    readonly title = input<string | undefined>(undefined);
    readonly view = input<SchedulerViewType | undefined>(undefined);
    readonly viewOptions = input<SchedulerHeaderViewOption[] | undefined>(undefined);
    readonly todayLabel = input<string | undefined>(undefined);
    readonly dir = input<'ltr' | 'rtl' | undefined>(undefined);
    readonly prev = input<(() => void) | undefined>(undefined);
    readonly next = input<(() => void) | undefined>(undefined);
    readonly today = input<(() => void) | undefined>(undefined);
    readonly changeView = input<((view: SchedulerViewType) => void) | undefined>(undefined);
    readonly computedTitle = computed(() => inputFallback(this.title(), this.context?.().title ?? ''));
    readonly computedView = computed(() => inputFallback(this.view(), this.context?.().view));
    readonly computedViewOptions = computed(() => inputFallback(this.viewOptions(), this.context?.().viewOptions ?? []));
    readonly computedTodayLabel = computed(() => inputFallback(this.todayLabel(), this.context?.().todayLabel ?? 'Today'));
    readonly computedDir = computed(() => inputFallback(this.dir(), this.context?.().dir ?? 'ltr'));
    readonly prevAriaLabel = computed(() => this.context?.().prevAriaLabel ?? 'Previous');
    readonly nextAriaLabel = computed(() => this.context?.().nextAriaLabel ?? 'Next');
    readonly viewSelectorAriaLabel = computed(() => this.context?.().viewSelectorAriaLabel ?? 'Select view');
    readonly hasViewSelector = computed(() => Boolean(this.computedView() && this.computedViewOptions().length > 1));
    readonly viewLabel = computed(() => this.computedViewOptions().find((option) => option.value === this.computedView())?.label ?? this.computedView() ?? '');
    readonly viewSelectOpen = signal(false);
    readonly activeViewIndex = signal(0);

    ngOnInit(): void {
        document.addEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    ngOnDestroy(): void {
        document.removeEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    goPrev(): void {
        (this.prev() ?? this.context?.().prevCallback ?? this.context?.().prev)?.();
    }
    goNext(): void {
        (this.next() ?? this.context?.().nextCallback ?? this.context?.().next)?.();
    }
    goToday(): void {
        (this.today() ?? this.context?.().todayCallback ?? this.context?.().today)?.();
    }
    onChangeView(view: SchedulerViewType): void {
        (this.changeView() ?? this.context?.().changeViewCallback ?? this.context?.().changeView)?.(view);
    }

    viewOptionClass(option: SchedulerHeaderViewOption, index: number): string {
        const selected = option.value === this.computedView();

        return [
            selected ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-200' : 'text-surface-700 dark:text-surface-100',
            index === this.activeViewIndex() && !selected && !option.disabled ? 'bg-surface-100 dark:bg-surface-800' : ''
        ].join(' ');
    }

    activateViewOption(index: number): void {
        if (!this.computedViewOptions()[index]?.disabled) this.activeViewIndex.set(index);
    }

    toggleViewSelect(): void {
        if (this.viewSelectOpen()) this.closeViewSelect();
        else this.openViewSelect();
    }

    selectViewOption(option: SchedulerHeaderViewOption | undefined): void {
        if (!option || option.disabled) return;

        this.onChangeView(option.value);
        this.closeViewSelect();
    }

    onViewSelectKeydown(event: KeyboardEvent): void {
        event.stopPropagation();

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();

                if (this.viewSelectOpen()) this.moveActiveViewOption(1);
                else this.openViewSelect();

                break;
            case 'ArrowUp':
                event.preventDefault();

                if (this.viewSelectOpen()) this.moveActiveViewOption(-1);
                else this.openViewSelect();

                break;
            case 'Home':
                if (this.viewSelectOpen()) {
                    event.preventDefault();
                    this.activeViewIndex.set(this.enabledViewIndex(0, 1));
                    this.scrollActiveViewOptionIntoView();
                }

                break;
            case 'End':
                if (this.viewSelectOpen()) {
                    event.preventDefault();
                    this.activeViewIndex.set(this.enabledViewIndex(this.computedViewOptions().length - 1, -1));
                    this.scrollActiveViewOptionIntoView();
                }

                break;
            case 'Enter':
            case ' ':
                event.preventDefault();

                if (this.viewSelectOpen()) this.selectViewOption(this.computedViewOptions()[this.activeViewIndex()]);
                else this.openViewSelect();

                break;
            case 'Escape':
                if (this.viewSelectOpen()) {
                    event.preventDefault();
                    this.closeViewSelect();
                }

                break;
            case 'Tab':
                this.closeViewSelect();
                break;
        }
    }

    private openViewSelect(): void {
        if (!this.hasViewSelector()) return;

        const selectedIndex = this.computedViewOptions().findIndex((option) => option.value === this.computedView() && !option.disabled);

        this.activeViewIndex.set(selectedIndex >= 0 ? selectedIndex : this.enabledViewIndex(0, 1));
        this.viewSelectOpen.set(true);
        this.scrollActiveViewOptionIntoView();
    }

    private closeViewSelect(): void {
        this.viewSelectOpen.set(false);
    }

    private moveActiveViewOption(delta: 1 | -1): void {
        const options = this.computedViewOptions();

        if (!options.some((option) => !option.disabled)) return;

        let index = this.activeViewIndex();

        for (let count = 0; count < options.length; count++) {
            index = (index + delta + options.length) % options.length;

            if (!options[index]?.disabled) {
                this.activeViewIndex.set(index);
                this.scrollActiveViewOptionIntoView();

                return;
            }
        }
    }

    private enabledViewIndex(start: number, direction: 1 | -1): number {
        const options = this.computedViewOptions();

        for (let index = start; index >= 0 && index < options.length; index += direction) {
            if (!options[index]?.disabled) return index;
        }

        return 0;
    }

    private scrollActiveViewOptionIntoView(): void {
        afterNextRender(
            () => {
                this.viewOptionElements()[this.activeViewIndex()]?.nativeElement.scrollIntoView({ block: 'nearest' });
            },
            { injector: this.injector }
        );
    }

    private readonly onDocumentPointerdown = (event: PointerEvent): void => {
        if (!this.viewSelectOpen()) return;

        const target = event.target;

        if (target instanceof Node && this.host.nativeElement.contains(target)) return;

        this.closeViewSelect();
    };
}
