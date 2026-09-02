import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Images } from '@primeicons/angular/images';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'image-upload-ui',
    imports: [Images],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            [disabled]="ctx.state().hasImageUploadPlaceholder"
            aria-label="Upload images"
            title="Upload Images"
            (click)="ctx.commands().uploadImages()"
        >
            <svg data-p-icon="images" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ImageUploadUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
