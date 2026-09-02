import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlignCenter } from '@primeicons/angular/align-center';
import { AlignJustify } from '@primeicons/angular/align-justify';
import { AlignLeft } from '@primeicons/angular/align-left';
import { AlignRight } from '@primeicons/angular/align-right';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';
import { Select } from 'primeng/select';

const options = [
    { label: 'Left', value: 'left' },
    { label: 'Center', value: 'center' },
    { label: 'Right', value: 'right' },
    { label: 'Justify', value: 'justify' }
];

const style = {
    root: {
        class: 'text-editor-toolbar-item',
        style: { width: 'auto' }
    },
    label: {
        style: { 'padding-block-start': '0', 'padding-block-end': '0', width: '1.5rem', 'padding-inline-end': '0', display: 'inline-flex', 'align-items': 'center', color: 'inherit' }
    },
    dropdown: {
        style: { width: '1rem', color: 'inherit' }
    },
    dropdownIcon: {
        style: { width: '0.625rem', height: '0.625rem', 'font-size': '0.625rem' }
    },
    option: {
        style: { 'font-size': '0.75rem', display: 'flex', 'align-items': 'center', gap: '0.5rem' }
    }
};

@Component({
    selector: 'text-align-ui',
    imports: [FormsModule, Select, AlignLeft, AlignCenter, AlignRight, AlignJustify],
    standalone: true,
    template: `
        <p-select [options]="options" [ngModel]="ctx.state().textAlign || 'left'" optionLabel="label" optionValue="value" size="small" [pt]="pt" ariaLabel="Text alignment" title="Text Alignment" (ngModelChange)="onChange($event)">
            <ng-template #selectedItem let-option>
                @switch (option?.value) {
                    @case ('left') {
                        <svg data-p-icon="align-left" class="text-editor-toolbar-item-icon" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case ('center') {
                        <svg data-p-icon="align-center" class="text-editor-toolbar-item-icon" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case ('right') {
                        <svg data-p-icon="align-right" class="text-editor-toolbar-item-icon" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case ('justify') {
                        <svg data-p-icon="align-justify" class="text-editor-toolbar-item-icon" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                }
            </ng-template>
            <ng-template #item let-option>
                @switch (option.value) {
                    @case ('left') {
                        <svg data-p-icon="align-left" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case ('center') {
                        <svg data-p-icon="align-center" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case ('right') {
                        <svg data-p-icon="align-right" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case ('justify') {
                        <svg data-p-icon="align-justify" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                }
                <span>{{ option.label }}</span>
            </ng-template>
        </p-select>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class TextAlignUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly options = options;
    readonly pt = style;

    onChange(value: 'left' | 'center' | 'right' | 'justify') {
        this.ctx.commands().textAlign(value);
    }
}
