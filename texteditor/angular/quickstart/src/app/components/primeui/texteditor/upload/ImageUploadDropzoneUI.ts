import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Image } from '@primeicons/angular/image';
import { UPLOAD_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'image-upload-dropzone-ui',
    imports: [Image],
    standalone: true,
    template: `
        <button type="button" class="text-editor-image-upload-idle" (click)="ctx.selectFiles()" (dragover)="$event.preventDefault()" (drop)="ctx.onDrop($event)">
            <svg data-p-icon="image" class="text-editor-image-upload-icon"></svg>
            <span class="text-editor-image-upload-text">Click to upload images or drag and drop</span>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ImageUploadDropzoneUI {
    readonly ctx = inject(UPLOAD_CONTEXT);
}
