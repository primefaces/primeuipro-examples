import { afterNextRender, ChangeDetectionStrategy, Component, computed, ElementRef, Injector, OnDestroy, OnInit, signal, viewChildren, ViewEncapsulation, inject } from '@angular/core';
import { Check } from '@primeicons/angular/check';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

interface FontFamilyOption {
    label: string;
    value: string;
}

const baseOptions: FontFamilyOption[] = [
    { label: 'Arial', value: 'Arial' },
    { label: 'Brush Script MT', value: 'Brush Script' },
    { label: 'Courier New', value: 'Courier New' },
    { label: 'Garamond', value: 'Garamond' },
    { label: 'Georgia', value: 'Georgia' },
    { label: 'Tahoma', value: 'Tahoma' },
    { label: 'Verdana', value: 'Verdana' },
    { label: 'Times New Roman', value: 'Times New Roman' },
    { label: 'Trebuchet MS', value: 'Trebuchet MS' }
];

@Component({
    selector: 'font-family-ui',
    imports: [Check, ChevronDown],
    standalone: true,
    template: `
        <div class="relative" (keydown)="onKeydown($event)">
            <button
                type="button"
                class="flex h-7 min-w-20 items-center justify-between gap-1.5 rounded border border-slate-200 bg-white px-2 text-xs text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                role="combobox"
                aria-haspopup="listbox"
                [attr.aria-expanded]="open() ? 'true' : 'false'"
                aria-label="Font family"
                title="Font Family"
                (click)="toggle()"
            >
                <span class="min-w-0 flex-1 truncate text-start">{{ selectedLabel() }}</span>
                <svg data-p-icon="chevron-down" class="shrink-0 size-2.5 text-slate-400 transition-transform dark:text-zinc-500" [class.rotate-180]="open()" aria-hidden="true"></svg>
            </button>
            @if (open()) {
                <div class="absolute start-0 z-50 mt-1 max-h-64 w-44 overflow-y-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800" role="listbox" aria-label="Font family">
                    @for (option of options(); track option.value; let index = $index) {
                        <button
                            #optionEl
                            type="button"
                            class="flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-start text-xs transition"
                            [class]="optionClass(option, index)"
                            role="option"
                            [attr.aria-selected]="option.value === current() ? 'true' : 'false'"
                            (mouseenter)="activeIndex.set(index)"
                            (click)="select(option.value)"
                        >
                            <span class="min-w-0 truncate" [style.font-family]="option.value">{{ option.label }}</span>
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
export class FontFamilyUI implements OnInit, OnDestroy {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    private readonly host = inject(ElementRef<HTMLElement>);
    private readonly injector = inject(Injector);

    readonly open = signal(false);
    readonly activeIndex = signal(0);

    private readonly optionEls = viewChildren<ElementRef<HTMLElement>>('optionEl');

    readonly current = computed(() => this.ctx.state().fontFamily ?? null);

    readonly options = computed<FontFamilyOption[]>(() => {
        const current = this.current();

        if (current && !baseOptions.some((o) => o.value === current)) {
            return [{ label: current, value: current }, ...baseOptions];
        }

        return baseOptions;
    });

    readonly selectedLabel = computed(() => this.options().find((o) => o.value === this.current())?.label ?? 'Font');

    ngOnInit(): void {
        document.addEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    ngOnDestroy(): void {
        document.removeEventListener('pointerdown', this.onDocumentPointerdown, true);
    }

    optionClass(option: FontFamilyOption, index: number): string {
        const selected = option.value === this.current();

        return [selected ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-slate-700 dark:text-zinc-300', index === this.activeIndex() && !selected ? 'bg-slate-100 dark:bg-zinc-700' : ''].join(' ');
    }

    toggle(): void {
        if (this.open()) this.closeMenu();
        else this.openMenu();
    }

    select(value: string): void {
        this.ctx.commands().fontFamily(value);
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
                    this.activeIndex.set(this.options().length - 1);
                }

                break;
            case 'Enter':
            case ' ':
                event.preventDefault();

                if (this.open()) {
                    const option = this.options()[this.activeIndex()];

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
        const i = this.options().findIndex((o) => o.value === this.current());

        return i >= 0 ? i : 0;
    }

    private move(delta: number): void {
        const count = this.options().length;

        if (!count) return;

        this.activeIndex.set((this.activeIndex() + delta + count) % count);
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
