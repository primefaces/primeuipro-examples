import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Image } from '@primeicons/angular/image';
import { UPLOAD_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'image-upload-dropzone-ui',
    imports: [Image],
    standalone: true,
    template: `
        <button
            type="button"
            class="flex flex-col items-center gap-2 p-6 border-2 border-dashed border-slate-300 dark:border-zinc-600 rounded-lg cursor-pointer w-full bg-transparent"
            (click)="ctx.selectFiles()"
            (dragover)="$event.preventDefault()"
            (drop)="ctx.onDrop($event)"
        >
            <svg data-p-icon="image" class="size-8 text-slate-400 dark:text-zinc-500"></svg>
            <span class="text-sm text-slate-500 dark:text-zinc-400">Click to upload images or drag and drop</span>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ImageUploadDropzoneUI {
    readonly ctx = inject(UPLOAD_CONTEXT);
}
