import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { UPLOAD_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'upload-progress-ui',
    standalone: true,
    template: `
        <div class="text-editor-upload-progress-list" role="status" aria-live="polite">
            @for (upload of ctx.uploads(); track upload.id) {
                <div class="text-editor-upload-item">
                    <div class="text-editor-upload-item-info">
                        <span class="text-editor-upload-item-name">{{ upload.fileName }}</span>
                        <span class="text-editor-upload-item-size">{{ upload.fileSizeFormatted }}</span>
                    </div>
                    <div class="text-editor-upload-item-bar" role="progressbar" [attr.aria-valuenow]="upload.progress" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="'Uploading ' + upload.fileName">
                        <div class="text-editor-upload-item-fill" [style.width.%]="upload.progress"></div>
                    </div>
                    @if (upload.status === 'uploading') {
                        <button type="button" class="text-editor-upload-item-cancel" [attr.aria-label]="'Cancel upload of ' + upload.fileName" (click)="upload.cancel()"><span aria-hidden="true">&#x2715;</span></button>
                    }
                </div>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class UploadProgressUI {
    readonly ctx = inject(UPLOAD_CONTEXT);
}
