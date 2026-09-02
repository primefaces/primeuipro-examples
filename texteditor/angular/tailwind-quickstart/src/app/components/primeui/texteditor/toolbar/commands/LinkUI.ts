import { ChangeDetectionStrategy, Component, computed, ElementRef, signal, ViewChild, ViewEncapsulation, inject } from '@angular/core';
import { Link } from '@primeicons/angular/link';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

let uid = 0;

@Component({
    selector: 'link-ui',
    imports: [Link],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            [class.bg-slate-200]="ctx.state().link"
            [class.dark:bg-zinc-600]="ctx.state().link"
            [attr.aria-pressed]="ctx.state().link"
            title="Insert Link"
            aria-label="Link"
            [attr.popovertarget]="popoverId"
            [style.anchor-name]="anchorName"
            [disabled]="disabled()"
            (click)="open()"
        >
            <svg data-p-icon="link" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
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
                        [id]="inputId"
                        type="text"
                        [value]="linkUrl()"
                        placeholder=" "
                        class="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-blue-500"
                        (input)="linkUrl.set($any($event.target).value)"
                        (keydown.enter)="$event.preventDefault(); apply()"
                    />
                    <label
                        [attr.for]="inputId"
                        class="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]"
                    >
                        Link URL
                    </label>
                </div>
                <div class="flex justify-end gap-2">
                    @if (linkUrl()) {
                        <button type="button" class="px-3 py-1 text-xs text-red-600 dark:text-red-400 border-0 rounded cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20" (click)="remove()">Remove</button>
                    }
                    <button
                        type="button"
                        class="px-3 py-1 text-xs text-slate-600 dark:text-zinc-400 border-0 rounded cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        [disabled]="!linkUrl()"
                        (click)="apply()"
                    >
                        {{ isEditing() ? 'Update' : 'Insert' }}
                    </button>
                </div>
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class LinkUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    private readonly _id = ++uid;
    readonly popoverId = `te-tw-link-popover-${this._id}`;
    readonly anchorName = `--te-tw-link-anchor-${this._id}`;
    readonly inputId = `te-tw-link-url-${this._id}`;
    readonly linkUrl = signal<string>('');
    readonly isEditing = signal<boolean>(false);
    readonly disabled = computed(() => !this.ctx.state().hasSelection && !this.ctx.state().link);

    @ViewChild('popover') popoverRef?: ElementRef<HTMLDivElement>;

    open(): void {
        this.linkUrl.set((this.ctx.state().linkUrl as string) || '');
        this.isEditing.set(Boolean(this.ctx.state().link && this.ctx.state().linkUrl));
    }

    apply(): void {
        const url = this.linkUrl();

        if (!url) return;

        if (this.isEditing()) this.ctx.commands().updateLink(url);
        else this.ctx.commands().insertLink(url);

        this.popoverRef?.nativeElement.hidePopover?.();
        this.linkUrl.set('');
        this.isEditing.set(false);
    }

    remove(): void {
        this.ctx.commands().removeLink();
        this.popoverRef?.nativeElement.hidePopover?.();
        this.linkUrl.set('');
        this.isEditing.set(false);
    }
}
