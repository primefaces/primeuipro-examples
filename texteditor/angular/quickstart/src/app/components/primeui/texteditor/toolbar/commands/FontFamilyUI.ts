import { ChangeDetectionStrategy, Component, computed, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';
import { Select } from 'primeng/select';

const baseOptions = [
    { label: 'Arial', value: 'Arial' },
    { label: 'Brush Script MT', value: 'Brush Script' },
    { label: 'Courier New', value: 'Courier New' },
    { label: 'Garamond', value: 'Garamond' },
    { label: 'Georgia', value: 'Georgia' },
    { label: 'Tahoma', value: 'Tahoma' },
    { label: 'Verdana', value: 'Verdana' },
    { label: 'Times New Roman', value: 'Times New Roman' },
    { label: 'Trebuchet MS', value: 'Trebuchet MS' }
];

const style = {
    root: {
        class: 'text-editor-toolbar-item',
        style: { width: 'auto' }
    },
    label: {
        style: { 'padding-block-start': '0', 'padding-block-end': '0', 'padding-inline-end': '0', display: 'inline-flex', 'align-items': 'center', color: 'inherit' }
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
    selector: 'font-family-ui',
    imports: [FormsModule, Select],
    standalone: true,
    template: `
        <p-select
            [options]="options()"
            [ngModel]="ctx.state().fontFamily"
            optionLabel="label"
            optionValue="value"
            placeholder="Font"
            size="small"
            [pt]="pt"
            ariaLabel="Font family"
            title="Font Family"
            (ngModelChange)="ctx.commands().fontFamily($event)"
        />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class FontFamilyUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly pt = style;
    readonly options = computed(() => {
        const current = this.ctx.state().fontFamily;

        if (current && !baseOptions.some((o) => o.value === current)) {
            return [{ label: 'Default', value: current }, ...baseOptions];
        }

        return baseOptions;
    });
}
