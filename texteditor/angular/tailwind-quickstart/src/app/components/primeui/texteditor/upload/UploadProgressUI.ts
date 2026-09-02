import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { UPLOAD_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'upload-progress-ui',
    standalone: true,
    template: `
        <div class="flex flex-col gap-2 p-3" role="status" aria-live="polite">
            @for (upload of ctx.uploads(); track upload.id) {
                <div class="flex items-center gap-3">
                    <div class="flex flex-col flex-1 min-w-0">
                        <span class="text-sm font-medium text-slate-700 dark:text-zinc-300 truncate">{{ upload.fileName }}</span>
                        <span class="text-xs text-slate-500 dark:text-zinc-400">{{ upload.fileSizeFormatted }}</span>
                    </div>
                    <div class="h-1 bg-slate-200 dark:bg-zinc-700 rounded-full overflow-hidden" role="progressbar" [attr.aria-valuenow]="upload.progress" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="'Uploading ' + upload.fileName">
                        <div class="h-full bg-blue-500 rounded-full transition-[width]" [style.width.%]="upload.progress"></div>
                    </div>
                    @if (upload.status === 'uploading') {
                        <button
                            type="button"
                            class="inline-flex items-center justify-center size-5 rounded border-0 text-slate-400 dark:text-zinc-500 hover:text-red-500 cursor-pointer p-0"
                            [attr.aria-label]="'Cancel upload of ' + upload.fileName"
                            (click)="upload.cancel()"
                        >
                            <span aria-hidden="true">&#x2715;</span>
                        </button>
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
