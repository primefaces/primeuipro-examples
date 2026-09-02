import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Link } from '@primeicons/angular/link';
import { Button } from 'primeng/button';
import { IftaLabel } from 'primeng/iftalabel';
import { InputText } from 'primeng/inputtext';
import { Popover } from 'primeng/popover';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

@Component({
    selector: 'link-ui',
    imports: [FormsModule, Link, Button, IftaLabel, InputText, Popover],
    standalone: true,
    template: `
        <button
            type="button"
            [class]="['text-editor-toolbar-item', { 'text-editor-toolbar-item-active': ctx.state().link }]"
            [attr.aria-pressed]="ctx.state().link"
            aria-label="Link"
            title="Insert Link"
            aria-haspopup="dialog"
            [disabled]="!ctx.state().hasSelection && !ctx.state().link"
            (click)="open($event)"
        >
            <svg data-p-icon="link" class="text-editor-toolbar-item-icon"></svg>
        </button>
        <p-popover #op ariaLabel="Insert link" (onShow)="onShow()">
            <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 18rem">
                <p-iftalabel>
                    <input #urlInput pInputText id="link_url" [ngModel]="url()" (ngModelChange)="url.set($event)" fluid (keydown.enter)="$event.preventDefault(); apply()" />
                    <label for="link_url">Link URL</label>
                </p-iftalabel>
                <div style="display: flex; justify-content: flex-end; gap: 0.5rem">
                    @if (editing()) {
                        <p-button label="Open" severity="secondary" size="small" text (onClick)="openLink()" />
                    }
                    @if (url()) {
                        <p-button label="Remove" severity="danger" size="small" text (onClick)="remove()" />
                    }
                    <p-button [label]="editing() ? 'Update' : 'Insert'" size="small" [disabled]="!url()" variant="text" severity="secondary" (onClick)="apply()" />
                </div>
            </div>
        </p-popover>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class LinkUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly op = viewChild.required<Popover>('op');
    readonly urlInput = viewChild<ElementRef<HTMLInputElement>>('urlInput');
    readonly url = signal('');
    readonly editing = signal(false);

    onShow() {
        this.urlInput()?.nativeElement.focus();
    }

    open(event: Event) {
        const state = this.ctx.state();

        this.url.set((state.linkUrl as string) || '');
        this.editing.set(Boolean(state.link && state.linkUrl));
        this.op().toggle(event);
    }

    apply() {
        const u = this.url();

        if (!u) return;

        if (this.editing()) this.ctx.commands().updateLink(u);
        else this.ctx.commands().insertLink(u);

        this.op().hide();
        this.url.set('');
        this.editing.set(false);
    }

    remove() {
        this.ctx.commands().removeLink();
        this.op().hide();
        this.url.set('');
        this.editing.set(false);
    }

    openLink() {
        this.ctx.commands().openLink();
        this.op().hide();
    }
}
