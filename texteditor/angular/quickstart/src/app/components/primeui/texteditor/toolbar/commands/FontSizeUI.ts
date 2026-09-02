import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';
import { Select } from 'primeng/select';

const options = [
    { label: '8px', value: '8px' },
    { label: '10px', value: '10px' },
    { label: '12px', value: '12px' },
    { label: '14px', value: '14px' },
    { label: '16px', value: '16px' },
    { label: '18px', value: '18px' },
    { label: '20px', value: '20px' },
    { label: '24px', value: '24px' },
    { label: '32px', value: '32px' },
    { label: '48px', value: '48px' }
];

const style = {
    root: {
        class: 'text-editor-toolbar-item',
        style: { width: 'auto' }
    },
    label: {
        style: { 'padding-block-start': '0', 'padding-block-end': '0', width: '2.25rem', 'padding-inline-end': '0', display: 'inline-flex', 'align-items': 'center', color: 'inherit' }
    },
    dropdown: {
        style: { width: '1rem', color: 'inherit' }
    },
    dropdownIcon: {
        style: { width: '0.625rem', height: '0.625rem', 'font-size': '0.625rem' }
    },
    option: {
        style: { 'font-size': '0.75rem' }
    }
};

@Component({
    selector: 'font-size-ui',
    imports: [FormsModule, Select],
    standalone: true,
    template: `
        <p-select [options]="options" [ngModel]="ctx.state().fontSize" optionLabel="label" optionValue="value" placeholder="Size" size="small" [pt]="pt" ariaLabel="Font size" title="Font Size" (ngModelChange)="ctx.commands().fontSize($event)" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class FontSizeUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly options = options;
    readonly pt = style;
}
