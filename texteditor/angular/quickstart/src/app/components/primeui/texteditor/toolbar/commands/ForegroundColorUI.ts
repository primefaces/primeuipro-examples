import { ChangeDetectionStrategy, Component, computed, ElementRef, viewChild, ViewEncapsulation, inject } from '@angular/core';
import { Palette } from '@primeicons/angular/palette';
import { Popover } from 'primeng/popover';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

const colors = [
    { label: 'Default', value: '', displayColor: '' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.8)', displayColor: 'rgb(140, 140, 140)' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.8)', displayColor: 'rgb(235, 87, 87)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.8)', displayColor: 'rgb(242, 153, 74)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.8)', displayColor: 'rgb(242, 201, 76)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.8)', displayColor: 'rgb(39, 174, 96)' },
    { label: 'Teal', value: 'rgba(56, 178, 172, 0.8)', displayColor: 'rgb(56, 178, 172)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.8)', displayColor: 'rgb(47, 128, 237)' },
    { label: 'Indigo', value: 'rgba(86, 103, 210, 0.8)', displayColor: 'rgb(86, 103, 210)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.8)', displayColor: 'rgb(155, 81, 224)' },
    { label: 'Pink', value: 'rgba(213, 63, 140, 0.8)', displayColor: 'rgb(213, 63, 140)' },
    { label: 'Cyan', value: 'rgba(0, 181, 216, 0.8)', displayColor: 'rgb(0, 181, 216)' }
];

@Component({
    selector: 'foreground-color-ui',
    imports: [Palette, Popover],
    standalone: true,
    template: `
        <button type="button" class="text-editor-toolbar-item text-editor-toolbar-color-btn" aria-label="Text color" title="Text Color" aria-haspopup="dialog" (click)="op.toggle($event)">
            <svg data-p-icon="palette" class="text-editor-toolbar-item-icon" [style.color]="iconColor()"></svg>
        </button>
        <p-popover #op ariaLabel="Text color" (onShow)="onShow()">
            <div #swatches class="text-editor-toolbar-color-swatch" role="group" aria-label="Text color">
                @for (c of colors; track c.label) {
                    <button
                        type="button"
                        class="text-editor-color-swatch-btn"
                        [attr.aria-label]="c.label"
                        [title]="c.label"
                        [attr.aria-pressed]="ctx.state().foregroundColor === c.value"
                        [style.backgroundColor]="c.displayColor || 'var(--p-text-editor-foreground)'"
                        (click)="apply(c.value)"
                    ></button>
                }
            </div>
        </p-popover>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ForegroundColorUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly colors = colors;
    readonly op = viewChild.required<Popover>('op');
    readonly swatches = viewChild<ElementRef<HTMLElement>>('swatches');
    readonly iconColor = computed(() => colors.find((c) => c.value === this.ctx.state().foregroundColor)?.displayColor || 'var(--p-text-muted-color)');

    onShow() {
        this.swatches()?.nativeElement.querySelector<HTMLElement>('button')?.focus();
    }

    apply(color: string) {
        this.ctx.commands().foregroundColor(color);
        this.op().hide();
    }
}
