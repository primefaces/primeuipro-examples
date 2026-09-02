import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Paperclip } from '@primeicons/angular/paperclip';
import { UPLOAD_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'document-upload-dropzone-ui',
    imports: [Paperclip],
    standalone: true,
    template: `
        <button
            type="button"
            class="flex items-center gap-2 p-4 border-2 border-dashed border-slate-300 dark:border-zinc-600 rounded-lg cursor-pointer w-full bg-transparent"
            (click)="ctx.selectFiles()"
            (dragover)="$event.preventDefault()"
            (drop)="ctx.onDrop($event)"
        >
            <svg data-p-icon="paperclip" class="size-4 text-slate-400 dark:text-zinc-500"></svg>
            <span class="text-sm text-slate-500 dark:text-zinc-400">Click to upload documents or drag and drop</span>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class DocumentUploadDropzoneUI {
    readonly ctx = inject(UPLOAD_CONTEXT);
}
