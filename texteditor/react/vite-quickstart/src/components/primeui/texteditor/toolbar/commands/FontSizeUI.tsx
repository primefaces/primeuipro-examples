import { ChevronDown } from '@primeicons/react/chevron-down';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { Select } from '@primereact/ui/select';
import { memo } from 'react';

const options = ['8px', '10px', '12px', '14px', '16px', '18px', '20px', '24px', '32px', '48px'].map((size) => ({ label: size, value: size }));

const pt = {
    root: { className: 'text-editor-toolbar-item', style: { width: 'auto' } },
    trigger: { style: { display: 'inline-flex', alignItems: 'center', paddingBlock: 0, paddingInline: 0, height: '100%', border: 0, background: 'transparent', color: 'inherit' } },
    value: { style: { display: 'inline-flex', alignItems: 'center', width: '2.25rem', paddingBlock: 0, paddingInlineEnd: 0, color: 'inherit' } },
    indicator: { style: { position: 'static', width: '1rem', color: 'inherit' } },
    option: { style: { fontSize: '0.75rem' } }
};

export const FontSizeUI = memo(function FontSizeUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <Select.Root
            value={(state.fontSize as string | undefined) ?? ''}
            options={options}
            optionLabel="label"
            optionValue="value"
            size="small"
            placeholder="Size"
            pt={pt}
            onValueChange={(event: { value: unknown }) => commands.fontSize(event.value as string)}
        >
            <Select.Trigger aria-label="Font size" title="Font Size">
                <Select.Value placeholder="Size" />
                <Select.Indicator>
                    <ChevronDown style={{ width: '0.625rem', height: '0.625rem' }} />
                </Select.Indicator>
            </Select.Trigger>
            <Select.Portal>
                <Select.Positioner>
                    <Select.Popup className="text-editor-toolbar-select-popup">
                        <Select.List />
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
});
