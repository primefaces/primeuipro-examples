import { ChangeDetectionStrategy, Component, ElementRef, input, signal, viewChild, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Image } from '@primeicons/angular/image';
import { Button } from 'primeng/button';
import { IftaLabel } from 'primeng/iftalabel';
import { InputText } from 'primeng/inputtext';
import { Popover } from 'primeng/popover';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'image-insert-ui',
    imports: [FormsModule, Image, Button, IftaLabel, InputText, Popover],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item" aria-label="Insert image" title="Insert Image" aria-haspopup="dialog" (click)="open($event)">
            <svg data-p-icon="image" class="text-editor-toolbar-item-icon"></svg>
        </button>
        <p-popover #op ariaLabel="Insert image" (onShow)="onShow()">
            <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 18rem">
                <p-iftalabel>
                    <input #urlInput pInputText id="image_url" [ngModel]="url()" (ngModelChange)="url.set($event)" fluid />
                    <label for="image_url">Image URL</label>
                </p-iftalabel>
                <p-iftalabel>
                    <input pInputText id="image_alt" [ngModel]="alt()" (ngModelChange)="alt.set($event)" fluid />
                    <label for="image_alt">Alt Text (optional)</label>
                </p-iftalabel>
                @if (!hideSize()) {
                    <div style="display: flex; gap: 0.5rem">
                        <p-iftalabel style="flex: 1">
                            <input pInputText id="image_width" [ngModel]="width()" (ngModelChange)="width.set($event)" fluid (keydown.enter)="insert()" />
                            <label for="image_width">Width</label>
                        </p-iftalabel>
                        <p-iftalabel style="flex: 1">
                            <input pInputText id="image_height" [ngModel]="height()" (ngModelChange)="height.set($event)" fluid (keydown.enter)="insert()" />
                            <label for="image_height">Height</label>
                        </p-iftalabel>
                    </div>
                }
                <div style="display: flex; justify-content: flex-end; gap: 0.5rem">
                    <p-button label="Insert" size="small" [disabled]="!url()" variant="text" severity="secondary" (onClick)="insert()" />
                </div>
            </div>
        </p-popover>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ImageInsertUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly hideSize = input<boolean>(false);
    readonly op = viewChild.required<Popover>('op');
    readonly urlInput = viewChild<ElementRef<HTMLInputElement>>('urlInput');
    readonly url = signal('');
    readonly alt = signal('');
    readonly width = signal('');
    readonly height = signal('');

    onShow() {
        this.urlInput()?.nativeElement.focus();
    }

    open(event: Event) {
        this.reset();
        this.op().toggle(event);
    }

    reset() {
        this.url.set('');
        this.alt.set('');
        this.width.set('');
        this.height.set('');
    }

    insert() {
        const u = this.url();

        if (!u) return;

        const attrs: Record<string, string> = {};

        if (this.alt()) attrs.alt = this.alt();

        if (this.width()) attrs.width = this.width();

        if (this.height()) attrs.height = this.height();

        this.ctx.commands().insertImage(u, Object.keys(attrs).length ? attrs : undefined);
        this.op().hide();
        this.reset();
    }
}
