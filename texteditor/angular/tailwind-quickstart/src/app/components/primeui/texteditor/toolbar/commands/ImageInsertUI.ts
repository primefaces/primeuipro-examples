import { ChangeDetectionStrategy, Component, ElementRef, input, signal, ViewChild, ViewEncapsulation, inject } from '@angular/core';
import { Image } from '@primeicons/angular/image';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

let uid = 0;

@Component({
    selector: 'image-insert-ui',
    imports: [Image],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            title="Insert Image"
            aria-label="Insert image"
            [attr.popovertarget]="popoverId"
            [style.anchor-name]="anchorName"
            (click)="reset()"
        >
            <svg data-p-icon="image" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>

        <div
            #popover
            [id]="popoverId"
            [attr.popover]="'auto'"
            [style.position-anchor]="anchorName"
            style="top: anchor(bottom); left: anchor(left); position-area: block-end span-inline-end; margin-top: 0.25rem"
            class="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg p-3 m-0 w-72"
        >
            <div class="flex flex-col gap-3">
                <div class="relative">
                    <input
                        type="text"
                        [value]="imageUrl()"
                        placeholder=" "
                        class="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-blue-500"
                        (input)="imageUrl.set($any($event.target).value)"
                    />
                    <label class="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]"> Image URL </label>
                </div>
                <div class="relative">
                    <input
                        type="text"
                        [value]="imageAlt()"
                        placeholder=" "
                        class="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-blue-500"
                        (input)="imageAlt.set($any($event.target).value)"
                    />
                    <label class="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                        Alt Text (optional)
                    </label>
                </div>
                @if (!hideSize()) {
                    <div class="flex gap-2">
                        <div class="relative flex-1">
                            <input
                                type="text"
                                [value]="imageWidth()"
                                placeholder=" "
                                class="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-blue-500"
                                (input)="imageWidth.set($any($event.target).value)"
                                (keydown.enter)="insert()"
                            />
                            <label class="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                                Width
                            </label>
                        </div>
                        <div class="relative flex-1">
                            <input
                                type="text"
                                [value]="imageHeight()"
                                placeholder=" "
                                class="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-blue-500"
                                (input)="imageHeight.set($any($event.target).value)"
                                (keydown.enter)="insert()"
                            />
                            <label class="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                                Height
                            </label>
                        </div>
                    </div>
                }
                <div class="flex justify-end gap-2">
                    <button
                        type="button"
                        class="px-3 py-1 text-xs text-slate-600 dark:text-zinc-400 border-0 rounded cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        [disabled]="!imageUrl()"
                        (click)="insert()"
                    >
                        Insert
                    </button>
                </div>
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ImageInsertUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly hideSize = input<boolean>(false);
    private readonly _id = ++uid;
    readonly popoverId = `te-tw-image-popover-${this._id}`;
    readonly anchorName = `--te-tw-image-anchor-${this._id}`;
    readonly imageUrl = signal<string>('');
    readonly imageAlt = signal<string>('');
    readonly imageWidth = signal<string>('');
    readonly imageHeight = signal<string>('');

    @ViewChild('popover') popoverRef?: ElementRef<HTMLDivElement>;

    reset(): void {
        this.imageUrl.set('');
        this.imageAlt.set('');
        this.imageWidth.set('');
        this.imageHeight.set('');
    }

    insert(): void {
        const url = this.imageUrl();

        if (!url) return;

        const attrs: Record<string, string> = {};

        if (this.imageAlt()) attrs.alt = this.imageAlt();

        if (this.imageWidth()) attrs.width = this.imageWidth();

        if (this.imageHeight()) attrs.height = this.imageHeight();

        this.ctx.commands().insertImage(url, Object.keys(attrs).length ? attrs : undefined);
        this.popoverRef?.nativeElement.hidePopover?.();
        this.reset();
    }
}
