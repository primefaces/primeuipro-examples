import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, Injector, OnDestroy, OnInit, signal, viewChildren, ViewEncapsulation, inject } from '@angular/core';
import { Check } from '@primeicons/angular/check';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { Heading4 } from '@primeicons/angular/heading-4';
import { Heading5 } from '@primeicons/angular/heading-5';
import { Heading6 } from '@primeicons/angular/heading-6';
import { Text } from '@primeicons/angular/text';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

interface HeadingOption {
    label: string;
    value: number | null;
    icon: string;
}

const options: HeadingOption[] = [
    { label: 'Normal', value: null, icon: 'text' },
    { label: 'Heading 1', value: 1, icon: 'heading-1' },
    { label: 'Heading 2', value: 2, icon: 'heading-2' },
    { label: 'Heading 3', value: 3, icon: 'heading-3' },
    { label: 'Heading 4', value: 4, icon: 'heading-4' },
    { label: 'Heading 5', value: 5, icon: 'heading-5' },
    { label: 'Heading 6', value: 6, icon: 'heading-6' }
];

@Component({
    selector: 'heading-ui',
    imports: [Check, ChevronDown, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, Text],
    standalone: true,
    template: `
        <div class="relative" (keydown)="onKeydown($event)">
            <button
                type="button"
                class="flex h-7 items-center justify-center gap-1 rounded border border-slate-200 bg-white px-1.5 text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                role="combobox"
                aria-haspopup="listbox"
                [attr.aria-expanded]="open() ? 'true' : 'false'"
                aria-label="Heading"
                title="Heading"
                (click)="toggle()"
            >
                @switch (currentIcon()) {
                    @case ('text') {
                        <svg data-p-icon="text" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('heading-1') {
                        <svg data-p-icon="heading-1" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('heading-2') {
                        <svg data-p-icon="heading-2" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('heading-3') {
                        <svg data-p-icon="heading-3" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('heading-4') {
                        <svg data-p-icon="heading-4" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('heading-5') {
                        <svg data-p-icon="heading-5" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('heading-6') {
                        <svg data-p-icon="heading-6" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                }
                <svg data-p-icon="chevron-down" class="shrink-0 size-2.5 text-slate-400 transition-transform dark:text-zinc-500" [class.rotate-180]="open()" aria-hidden="true"></svg>
            </button>
            @if (open()) {
                <div class="absolute start-0 z-50 mt-1 w-40 overflow-y-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800" role="listbox" aria-label="Heading">
                    @for (option of options; track option.label; let index = $index) {
                        <button
                            #optionEl
                            type="button"
                            class="flex w-full items-center gap-2 rounded px-2 py-1.5 text-start text-xs transition"
                            [class]="optionClass(option, index)"
                            role="option"
                            [attr.aria-selected]="option.value === current() ? 'true' : 'false'"
                            (mouseenter)="activeIndex.set(index)"
                            (click)="select(option.value)"
                        >
                            @switch (option.icon) {
                                @case ('text') {
                                    <svg data-p-icon="text" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('heading-1') {
                                    <svg data-p-icon="heading-1" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('heading-2') {
                                    <svg data-p-icon="heading-2" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('heading-3') {
                                    <svg data-p-icon="heading-3" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('heading-4') {
                                    <svg data-p-icon="heading-4" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('heading-5') {
                                    <svg data-p-icon="heading-5" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('heading-6') {
                                    <svg data-p-icon="heading-6" class="size-3.5 shrink-0"></svg>
                                }
                            }
                            <span class="min-w-0 flex-1 truncate">{{ option.label }}</span>
                            @if (option.value === current()) {
                                <svg data-p-icon="check" class="shrink-0 size-2.5" aria-hidden="true"></svg>
                            }
                        </button>
                    }
                </div>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class HeadingUI implements OnInit, OnDestroy {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    private readonly host = inject(ElementRef<HTMLElement>);
    private readonly injector = inject(Injector);

    readonly options = options;
    readonly open = signal(false);
    readonly activeIndex = signal(0);

    private readonly optionEls = viewChildren<ElementRef<HTMLElement>>('optionEl');

    readonly current = computed<number | null>(() => this.ctx.state().heading ?? null);
    readonly currentIcon = computed(() => options.find((o) => o.value === this.current())?.icon ?? 'text');

    ngOnInit(): void {
        document.addEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    ngOnDestroy(): void {
        document.removeEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    optionClass(option: HeadingOption, index: number): string {
        const selected = option.value === this.current();

        return [selected ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-slate-700 dark:text-zinc-300', index === this.activeIndex() && !selected ? 'bg-slate-100 dark:bg-zinc-700' : ''].join(' ');
    }

    toggle(): void {
        if (this.open()) this.closeMenu();
        else this.openMenu();
    }

    select(value: number | null): void {
        this.apply(value);
        this.closeMenu();
    }

    onKeydown(event: KeyboardEvent): void {
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();

                if (this.open()) this.move(1);
                else this.openMenu();

                break;
            case 'ArrowUp':
                event.preventDefault();

                if (this.open()) this.move(-1);
                else this.openMenu();

                break;
            case 'Home':
                if (this.open()) {
                    event.preventDefault();
                    this.activeIndex.set(0);
                }

                break;
            case 'End':
                if (this.open()) {
                    event.preventDefault();
                    this.activeIndex.set(options.length - 1);
                }

                break;
            case 'Enter':
            case ' ':
                event.preventDefault();

                if (this.open()) {
                    const option = options[this.activeIndex()];

                    if (option) this.select(option.value);
                } else {
                    this.openMenu();
                }

                break;
            case 'Escape':
                if (this.open()) {
                    event.preventDefault();
                    this.closeMenu();
                }

                break;
            case 'Tab':
                this.closeMenu();
                break;
        }
    }

    private apply(value: number | null): void {
        if (value == null) this.ctx.commands().paragraph();
        else this.ctx.commands().heading(value);
    }

    private openMenu(): void {
        this.activeIndex.set(this.selectedIndex());
        this.open.set(true);
        this.scrollActiveIntoView();
    }

    private closeMenu(): void {
        this.open.set(false);
    }

    private selectedIndex(): number {
        const i = options.findIndex((o) => o.value === this.current());

        return i >= 0 ? i : 0;
    }

    private move(delta: number): void {
        this.activeIndex.set((this.activeIndex() + delta + options.length) % options.length);
        this.scrollActiveIntoView();
    }

    private scrollActiveIntoView(): void {
        afterNextRender(
            () => {
                this.optionEls()[this.activeIndex()]?.nativeElement.scrollIntoView({ block: 'nearest' });
            },
            { injector: this.injector }
        );
    }

    private readonly onDocumentPointerdown = (event: PointerEvent): void => {
        if (!this.open()) return;

        const target = event.target;

        if (target instanceof Node && this.host.nativeElement.contains(target)) return;

        this.closeMenu();
    };
}
