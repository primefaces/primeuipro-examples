import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Paperclip } from '@primeicons/angular/paperclip';
import { UPLOAD_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'document-upload-dropzone-ui',
    imports: [Paperclip],
    standalone: true,
    template: `
        <button type="button" class="text-editor-document-upload-idle" (click)="ctx.selectFiles()" (dragover)="$event.preventDefault()" (drop)="ctx.onDrop($event)">
            <svg data-p-icon="paperclip" class="text-editor-document-upload-icon"></svg>
            <span class="text-editor-document-upload-text">Click to upload documents or drag and drop</span>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class DocumentUploadDropzoneUI {
    readonly ctx = inject(UPLOAD_CONTEXT);
}
