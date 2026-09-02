import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Check } from '@primeicons/angular/check';
import { BLOCK_MENU_CONTEXT } from '@primeui/angular-texteditor';

const textColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.8)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.8)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.8)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.8)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.8)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.8)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.8)' }
];

const bgColors = [
    { label: 'Default', value: '' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.25)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.25)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.25)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.25)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.25)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.25)' },
    { label: 'Gray', value: 'rgba(140, 140, 140, 0.2)' }
];

@Component({
    selector: 'block-color-submenu-ui',
    imports: [Check],
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            <span class="text-editor-menu-category">Text Color</span>
            @for (c of textColors; track c.label) {
                <button role="menuitem" type="button" class="text-editor-menu-item" (click)="ctx.commands().foregroundColor(c.value)">
                    <span class="text-editor-color-swatch-btn" [style.backgroundColor]="c.value || 'var(--p-text-editor-foreground)'"></span>
                    <span>{{ c.label }}</span>
                    @if ((ctx.state().foregroundColor || '') === c.value) {
                        <svg data-p-icon="check" class="text-editor-menu-item-check-icon"></svg>
                    }
                </button>
            }
            <span role="separator" class="text-editor-menu-separator"></span>
            <span class="text-editor-menu-category">Background Color</span>
            @for (c of bgColors; track c.label) {
                <button role="menuitem" type="button" class="text-editor-menu-item" (click)="ctx.commands().backgroundColor(c.value)">
                    <span class="text-editor-color-swatch-btn" [style.backgroundColor]="c.value || 'var(--p-text-editor-background)'"></span>
                    <span>{{ c.label }}</span>
                    @if ((ctx.state().backgroundColor || '') === c.value) {
                        <svg data-p-icon="check" class="text-editor-menu-item-check-icon"></svg>
                    }
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class ColorSubmenuUI {
    readonly ctx = inject(BLOCK_MENU_CONTEXT);
    readonly textColors = textColors;
    readonly bgColors = bgColors;
}
