import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Heading1 } from '@primeicons/angular/heading-1';
import { Heading2 } from '@primeicons/angular/heading-2';
import { Heading3 } from '@primeicons/angular/heading-3';
import { Heading4 } from '@primeicons/angular/heading-4';
import { Heading5 } from '@primeicons/angular/heading-5';
import { Heading6 } from '@primeicons/angular/heading-6';
import { Text } from '@primeicons/angular/text';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';
import { Select } from 'primeng/select';

const options = [
    { label: 'Normal', value: null },
    { label: 'Heading 1', value: 1 },
    { label: 'Heading 2', value: 2 },
    { label: 'Heading 3', value: 3 },
    { label: 'Heading 4', value: 4 },
    { label: 'Heading 5', value: 5 },
    { label: 'Heading 6', value: 6 }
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
    selector: 'heading-ui',
    imports: [FormsModule, Select, Text, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6],
    standalone: true,
    template: `
        <p-select [options]="options" [ngModel]="ctx.state().heading" optionLabel="label" optionValue="value" size="small" [pt]="pt" ariaLabel="Heading" title="Heading" (ngModelChange)="onChange($event)">
            <ng-template #selectedItem let-value>
                @switch (value) {
                    @case (1) {
                        <svg data-p-icon="heading-1" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case (2) {
                        <svg data-p-icon="heading-2" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case (3) {
                        <svg data-p-icon="heading-3" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case (4) {
                        <svg data-p-icon="heading-4" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case (5) {
                        <svg data-p-icon="heading-5" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @case (6) {
                        <svg data-p-icon="heading-6" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                    @default {
                        <svg data-p-icon="text" class="text-editor-toolbar-item-icon" style="width: 0.75rem; height: 0.75rem; color: var(--p-text-muted-color)"></svg>
                    }
                }
            </ng-template>
            <ng-template #item let-option>
                @switch (option.value) {
                    @case (1) {
                        <svg data-p-icon="heading-1" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case (2) {
                        <svg data-p-icon="heading-2" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case (3) {
                        <svg data-p-icon="heading-3" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case (4) {
                        <svg data-p-icon="heading-4" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case (5) {
                        <svg data-p-icon="heading-5" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @case (6) {
                        <svg data-p-icon="heading-6" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                    @default {
                        <svg data-p-icon="text" class="text-editor-toolbar-item-icon" style="color: var(--p-text-muted-color)"></svg>
                    }
                }
                <span>{{ option.label }}</span>
            </ng-template>
        </p-select>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class HeadingUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly options = options;
    readonly pt = style;

    onChange(value: number | null) {
        if (!value) this.ctx.commands().paragraph();
        else this.ctx.commands().heading(value);
    }
}
