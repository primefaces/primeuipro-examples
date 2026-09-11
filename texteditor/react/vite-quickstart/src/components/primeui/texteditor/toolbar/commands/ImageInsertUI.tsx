import { Image as ImageIcon } from '@primeicons/react/image';
import { useTextEditorContext } from '@primeui/react-texteditor';
import type { UsePopoverOpenChangeEvent } from '@primereact/types/headless/popover';
import { Button } from '@primereact/ui/button';
import { IftaLabel } from '@primereact/ui/iftalabel';
import { InputText } from '@primereact/ui/inputtext';
import { Popover } from '@primereact/ui/popover';
import { memo, type ChangeEvent, type KeyboardEvent, useId, useState } from 'react';

export interface ImageInsertUIProps {
    hideSize?: boolean;
}

const focusFirst = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

export const ImageInsertUI = memo(function ImageInsertUI({ hideSize = false }: ImageInsertUIProps) {
    const { commands } = useTextEditorContext();
    const urlId = useId();
    const altId = useId();
    const widthId = useId();
    const heightId = useId();
    const [open, setOpen] = useState(false);
    const [url, setUrl] = useState('');
    const [alt, setAlt] = useState('');
    const [width, setWidth] = useState('');
    const [height, setHeight] = useState('');

    const reset = () => {
        setUrl('');
        setAlt('');
        setWidth('');
        setHeight('');
    };

    const onOpenChange = (event: UsePopoverOpenChangeEvent) => {
        reset();
        setOpen(!!event.value);
    };

    const insert = () => {
        if (!url) return;

        const attrs: Record<string, string> = {};

        if (alt) attrs.alt = alt;

        if (width) attrs.width = width;

        if (height) attrs.height = height;

        commands.insertImage(url, Object.keys(attrs).length ? attrs : undefined);
        setOpen(false);
        reset();
    };

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') insert();
    };

    return (
        <Popover.Root open={open} onOpenChange={onOpenChange}>
            <Popover.Trigger className="text-editor-toolbar-item" aria-haspopup="dialog" aria-label="Insert image" title="Insert Image">
                <ImageIcon className="text-editor-toolbar-item-icon" />
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Positioner>
                    <Popover.Popup aria-label="Insert image">
                        <Popover.Content>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '18rem' }}>
                                <IftaLabel>
                                    <InputText id={urlId} ref={focusFirst} value={url} fluid onChange={(event: ChangeEvent<HTMLInputElement>) => setUrl(event.target.value)} />
                                    <label htmlFor={urlId}>Image URL</label>
                                </IftaLabel>
                                <IftaLabel>
                                    <InputText id={altId} value={alt} fluid onChange={(event: ChangeEvent<HTMLInputElement>) => setAlt(event.target.value)} />
                                    <label htmlFor={altId}>Alt Text (optional)</label>
                                </IftaLabel>
                                {!hideSize && (
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <IftaLabel style={{ flex: 1 }}>
                                            <InputText id={widthId} value={width} fluid onChange={(event: ChangeEvent<HTMLInputElement>) => setWidth(event.target.value)} onKeyDown={onKeyDown} />
                                            <label htmlFor={widthId}>Width</label>
                                        </IftaLabel>
                                        <IftaLabel style={{ flex: 1 }}>
                                            <InputText id={heightId} value={height} fluid onChange={(event: ChangeEvent<HTMLInputElement>) => setHeight(event.target.value)} onKeyDown={onKeyDown} />
                                            <label htmlFor={heightId}>Height</label>
                                        </IftaLabel>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                    <Button size="small" disabled={!url} variant="text" severity="secondary" onClick={insert}>
                                        Insert
                                    </Button>
                                </div>
                            </div>
                        </Popover.Content>
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
});
