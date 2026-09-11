import { ChevronDown } from '@primeicons/react/chevron-down';
import { Heading1 as Heading1Icon } from '@primeicons/react/heading-1';
import { Heading2 as Heading2Icon } from '@primeicons/react/heading-2';
import { Heading3 as Heading3Icon } from '@primeicons/react/heading-3';
import { Heading4 as Heading4Icon } from '@primeicons/react/heading-4';
import { Heading5 as Heading5Icon } from '@primeicons/react/heading-5';
import { Heading6 as Heading6Icon } from '@primeicons/react/heading-6';
import { Text as TextIcon } from '@primeicons/react/text';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { Select } from '@primereact/ui/select';
import { memo, type FC } from 'react';
import type { IconProps } from '@primeicons/react';

interface HeadingOption {
    label: string;
    value: number | null;
    icon: FC<IconProps>;
}

const options: HeadingOption[] = [
    { label: 'Normal', value: null, icon: TextIcon },
    { label: 'Heading 1', value: 1, icon: Heading1Icon },
    { label: 'Heading 2', value: 2, icon: Heading2Icon },
    { label: 'Heading 3', value: 3, icon: Heading3Icon },
    { label: 'Heading 4', value: 4, icon: Heading4Icon },
    { label: 'Heading 5', value: 5, icon: Heading5Icon },
    { label: 'Heading 6', value: 6, icon: Heading6Icon }
];

const iconStyle = { width: '0.75rem', height: '0.75rem', color: 'var(--p-text-muted-color)' };

const pt = {
    root: { className: 'text-editor-toolbar-item', style: { width: 'auto' } },
    trigger: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInline: 0, height: '100%', border: 0, background: 'transparent', color: 'inherit' } },
    value: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInlineEnd: 0, color: 'inherit' } },
    indicator: { style: { position: 'static', width: '1rem', color: 'inherit' } },
    option: { style: { fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' } }
};

export const HeadingUI = memo(function HeadingUI() {
    const { commands, state } = useTextEditorContext();
    const current = (state.heading as number | undefined) ?? null;
    const ActiveIcon = (options.find((option) => option.value === current) ?? options[0]).icon;

    return (
        <Select.Root
            value={current}
            options={options}
            optionLabel="label"
            optionValue="value"
            size="small"
            pt={pt}
            onValueChange={(event: { value: unknown }) => {
                const level = event.value as number | null;

                if (level) commands.heading(level);
                else commands.paragraph();
            }}
        >
            <Select.Trigger aria-label="Heading" title="Heading">
                <Select.Value>
                    <ActiveIcon style={iconStyle} />
                </Select.Value>
                <Select.Indicator>
                    <ChevronDown style={{ width: '0.625rem', height: '0.625rem' }} />
                </Select.Indicator>
            </Select.Trigger>
            <Select.Portal>
                <Select.Positioner>
                    <Select.Popup className="text-editor-toolbar-select-popup">
                        <Select.List>
                            {options.map((option, index) => (
                                <Select.Option key={option.label} index={index}>
                                    <option.icon className="text-editor-toolbar-item-icon" style={{ color: 'var(--p-text-muted-color)' }} />
                                    <span>{option.label}</span>
                                </Select.Option>
                            ))}
                        </Select.List>
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
});
