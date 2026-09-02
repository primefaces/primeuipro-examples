import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Upload } from '@primeicons/angular/upload';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'document-upload-ui',
    imports: [Upload],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            [disabled]="ctx.state().hasDocumentUploadPlaceholder"
            aria-label="Upload document"
            title="Upload Document"
            (click)="ctx.commands().uploadDocuments()"
        >
            <svg data-p-icon="upload" class="size-3.5 text-slate-600 dark:text-zinc-400"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class DocumentUploadUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
