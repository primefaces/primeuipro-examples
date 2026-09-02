import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Images } from '@primeicons/angular/images';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'image-upload-ui',
    imports: [Images],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" [disabled]="ctx.state().hasImageUploadPlaceholder" aria-label="Upload images" title="Upload Images" (click)="ctx.commands().uploadImages()">
            <svg data-p-icon="images" class="text-editor-toolbar-item-icon"></svg>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ImageUploadUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
}
