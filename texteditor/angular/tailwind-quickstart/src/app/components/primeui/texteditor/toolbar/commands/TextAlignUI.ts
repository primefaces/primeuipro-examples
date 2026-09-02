import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, Injector, OnDestroy, OnInit, signal, viewChildren, ViewEncapsulation, inject } from '@angular/core';
import { AlignCenter } from '@primeicons/angular/align-center';
import { AlignJustify } from '@primeicons/angular/align-justify';
import { AlignLeft } from '@primeicons/angular/align-left';
import { AlignRight } from '@primeicons/angular/align-right';
import { Check } from '@primeicons/angular/check';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

interface TextAlignOption {
    label: string;
    value: string;
    icon: string;
}

const options: TextAlignOption[] = [
    { label: 'Left', value: 'left', icon: 'align-left' },
    { label: 'Center', value: 'center', icon: 'align-center' },
    { label: 'Right', value: 'right', icon: 'align-right' },
    { label: 'Justify', value: 'justify', icon: 'align-justify' }
];

@Component({
    selector: 'text-align-ui',
    imports: [AlignCenter, AlignJustify, AlignLeft, AlignRight, Check, ChevronDown],
    standalone: true,
    template: `
        <div class="relative" (keydown)="onKeydown($event)">
            <button
                type="button"
                class="flex h-7 items-center justify-center gap-1 rounded border border-slate-200 bg-white px-1.5 text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                role="combobox"
                aria-haspopup="listbox"
                [attr.aria-expanded]="open() ? 'true' : 'false'"
                aria-label="Text alignment"
                title="Text Alignment"
                (click)="toggle()"
            >
                @switch (currentIcon()) {
                    @case ('align-left') {
                        <svg data-p-icon="align-left" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('align-center') {
                        <svg data-p-icon="align-center" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('align-right') {
                        <svg data-p-icon="align-right" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                    @case ('align-justify') {
                        <svg data-p-icon="align-justify" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
                    }
                }
                <svg data-p-icon="chevron-down" class="shrink-0 size-2.5 text-slate-400 transition-transform dark:text-zinc-500" [class.rotate-180]="open()" aria-hidden="true"></svg>
            </button>
            @if (open()) {
                <div class="absolute start-0 z-50 mt-1 w-36 overflow-y-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800" role="listbox" aria-label="Text alignment">
                    @for (option of options; track option.value; let index = $index) {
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
                                @case ('align-left') {
                                    <svg data-p-icon="align-left" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('align-center') {
                                    <svg data-p-icon="align-center" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('align-right') {
                                    <svg data-p-icon="align-right" class="size-3.5 shrink-0"></svg>
                                }
                                @case ('align-justify') {
                                    <svg data-p-icon="align-justify" class="size-3.5 shrink-0"></svg>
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
export class TextAlignUI implements OnInit, OnDestroy {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    private readonly host = inject(ElementRef<HTMLElement>);
    private readonly injector = inject(Injector);

    readonly options = options;
    readonly open = signal(false);
    readonly activeIndex = signal(0);

    private readonly optionEls = viewChildren<ElementRef<HTMLElement>>('optionEl');

    readonly current = computed(() => this.ctx.state().textAlign || 'left');
    readonly currentIcon = computed(() => options.find((o) => o.value === this.current())?.icon ?? 'align-left');

    ngOnInit(): void {
        document.addEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    ngOnDestroy(): void {
        document.removeEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    optionClass(option: TextAlignOption, index: number): string {
        const selected = option.value === this.current();

        return [selected ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-slate-700 dark:text-zinc-300', index === this.activeIndex() && !selected ? 'bg-slate-100 dark:bg-zinc-700' : ''].join(' ');
    }

    toggle(): void {
        if (this.open()) this.closeMenu();
        else this.openMenu();
    }

    select(value: string): void {
        this.ctx.commands().textAlign(value);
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
