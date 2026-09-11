import { Link as LinkIcon } from '@primeicons/react/link';
import { useTextEditorContext } from '@primeui/react-texteditor';
import type { UsePopoverOpenChangeEvent } from '@primereact/types/headless/popover';
import { cn } from '@primeuix/utils';
import { Button } from '@primereact/ui/button';
import { IftaLabel } from '@primereact/ui/iftalabel';
import { InputText } from '@primereact/ui/inputtext';
import { Popover } from '@primereact/ui/popover';
import { memo, type ChangeEvent, type KeyboardEvent, useId, useState } from 'react';

const focusFirst = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

export const LinkUI = memo(function LinkUI() {
    const { commands, state } = useTextEditorContext();
    const urlId = useId();
    const [open, setOpen] = useState(false);
    const [url, setUrl] = useState('');
    const [editing, setEditing] = useState(false);

    const reset = () => {
        setOpen(false);
        setUrl('');
        setEditing(false);
    };

    const onOpenChange = (event: UsePopoverOpenChangeEvent) => {
        if (event.value) {
            setUrl((state.linkUrl as string) || '');
            setEditing(Boolean(state.link && state.linkUrl));
            setOpen(true);
        } else {
            reset();
        }
    };

    const apply = () => {
        if (!url) return;

        if (editing) commands.updateLink(url);
        else commands.insertLink(url);

        reset();
    };

    const remove = () => {
        commands.removeLink();
        reset();
    };

    const openLink = () => {
        commands.openLink();
        reset();
    };

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== 'Enter') return;

        event.preventDefault();
        apply();
    };

    return (
        <Popover.Root open={open} onOpenChange={onOpenChange}>
            <Popover.Trigger
                className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.link })}
                aria-haspopup="dialog"
                aria-label="Link"
                aria-pressed={!!state.link}
                title="Insert Link"
                disabled={!state.hasSelection && !state.link}
            >
                <LinkIcon className="text-editor-toolbar-item-icon" />
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Positioner>
                    <Popover.Popup aria-label="Insert link">
                        <Popover.Content>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '18rem' }}>
                                <IftaLabel>
                                    <InputText id={urlId} ref={focusFirst} value={url} fluid onChange={(event: ChangeEvent<HTMLInputElement>) => setUrl(event.target.value)} onKeyDown={onKeyDown} />
                                    <label htmlFor={urlId}>Link URL</label>
                                </IftaLabel>
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                    {editing && (
                                        <Button severity="secondary" size="small" variant="text" onClick={openLink}>
                                            Open
                                        </Button>
                                    )}
                                    {!!url && (
                                        <Button severity="danger" size="small" variant="text" onClick={remove}>
                                            Remove
                                        </Button>
                                    )}
                                    <Button size="small" disabled={!url} variant="text" severity="secondary" onClick={apply}>
                                        {editing ? 'Update' : 'Insert'}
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
