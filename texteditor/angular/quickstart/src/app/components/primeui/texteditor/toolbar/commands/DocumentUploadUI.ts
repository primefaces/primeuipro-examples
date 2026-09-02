import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Upload } from '@primeicons/angular/upload';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'document-upload-ui',
    imports: [Upload],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [disabled]="ctx.state().hasDocumentUploadPlaceholder" aria-label="Upload document" title="Upload Document" (click)="ctx.commands().uploadDocuments()">
            <svg data-p-icon="upload" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class DocumentUploadUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
