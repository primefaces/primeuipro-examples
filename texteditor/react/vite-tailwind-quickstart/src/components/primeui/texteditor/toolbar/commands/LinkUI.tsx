import { Link as LinkIcon } from '@primeicons/react/link';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo, useId, useRef, useState } from 'react';

export const LinkUI = memo(function LinkUI() {
    const { commands, state } = useTextEditorContext();
    const popoverRef = useRef<HTMLDivElement | null>(null);
    const [linkUrl, setLinkUrl] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const id = useId();
    const popoverId = `link-popover-${id}`;
    const anchorName = `--link-anchor-${id.replace(/[^\w]/g, '')}`;

    const open = () => {
        setLinkUrl((state.linkUrl as string) || '');
        setIsEditing(Boolean(state.link && state.linkUrl));
    };

    const apply = () => {
        if (!linkUrl) return;

        if (isEditing) commands.updateLink(linkUrl);
        else commands.insertLink(linkUrl);

        popoverRef.current?.hidePopover?.();
        setLinkUrl('');
        setIsEditing(false);
    };

    const remove = () => {
        commands.removeLink();
        popoverRef.current?.hidePopover?.();
        setLinkUrl('');
        setIsEditing(false);
    };

    const openLink = () => commands.openLink();

    return (
        <>
            <button
                type="button"
                className={cn(
                    'inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none',
                    state.link ? 'bg-slate-200 dark:bg-zinc-600' : ''
                )}
                aria-pressed={state.link}
                title="Insert Link"
                aria-haspopup="dialog"
                aria-label="Link"
                popoverTarget={popoverId}
                style={{ anchorName } as React.CSSProperties}
                disabled={!state.hasSelection && !state.link}
                onClick={open}
            >
                <LinkIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
            </button>

            <div
                id={popoverId}
                ref={popoverRef}
                popover="auto"
                role="dialog"
                aria-label="Insert link"
                className="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg p-3 m-0 w-72"
                style={
                    {
                        positionAnchor: anchorName,
                        top: 'anchor(bottom)',
                        left: 'anchor(left)',
                        positionArea: 'block-end span-inline-end',
                        marginTop: '0.25rem'
                    } as React.CSSProperties
                }
            >
                <div className="flex flex-col gap-3">
                    <div className="relative">
                        <input
                            id={`link_url_${id}`}
                            type="text"
                            value={linkUrl}
                            placeholder=" "
                            className="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            onChange={(e) => setLinkUrl(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    apply();
                                }
                            }}
                        />
                        <label
                            htmlFor={`link_url_${id}`}
                            className="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]"
                        >
                            Link URL
                        </label>
                    </div>
                    <div className="flex justify-end gap-2">
                        {isEditing ? (
                            <button
                                type="button"
                                className="px-3 py-1 text-xs text-slate-600 dark:text-zinc-400 border-0 rounded-md cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                onClick={openLink}
                            >
                                Open
                            </button>
                        ) : null}
                        {linkUrl ? (
                            <button
                                type="button"
                                className="px-3 py-1 text-xs text-red-600 dark:text-red-400 border-0 rounded-md cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                onClick={remove}
                            >
                                Remove
                            </button>
                        ) : null}
                        <button
                            type="button"
                            className="px-3 py-1 text-xs text-slate-600 dark:text-zinc-400 border-0 rounded-md cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-40 disabled:cursor-not-allowed"
                            disabled={!linkUrl}
                            onClick={apply}
                        >
                            {isEditing ? 'Update' : 'Insert'}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
});
