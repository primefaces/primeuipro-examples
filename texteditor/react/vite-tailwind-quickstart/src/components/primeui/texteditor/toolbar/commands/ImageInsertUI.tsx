import { Image as ImageIcon } from '@primeicons/react/image';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo, useId, useRef, useState } from 'react';

export interface ImageInsertUIProps {
    hideSize?: boolean;
}

export const ImageInsertUI = memo(function ImageInsertUI({ hideSize = false }: ImageInsertUIProps) {
    const { commands } = useTextEditorContext();
    const popoverRef = useRef<HTMLDivElement | null>(null);
    const [imageUrl, setImageUrl] = useState('');
    const [imageAlt, setImageAlt] = useState('');
    const [imageWidth, setImageWidth] = useState('');
    const [imageHeight, setImageHeight] = useState('');
    const id = useId();
    const popoverId = `image-popover-${id}`;
    const anchorName = `--image-anchor-${id.replace(/[^\w]/g, '')}`;

    const reset = () => {
        setImageUrl('');
        setImageAlt('');
        setImageWidth('');
        setImageHeight('');
    };

    const insert = () => {
        if (!imageUrl) return;

        const attrs: Record<string, string> = {};

        if (imageAlt) attrs.alt = imageAlt;

        if (imageWidth) attrs.width = imageWidth;

        if (imageHeight) attrs.height = imageHeight;

        commands.insertImage(imageUrl, Object.keys(attrs).length ? attrs : undefined);
        popoverRef.current?.hidePopover?.();
        reset();
    };

    return (
        <>
            <button
                type="button"
                className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
                title="Insert Image"
                aria-haspopup="dialog"
                aria-label="Insert image"
                popoverTarget={popoverId}
                style={{ anchorName } as React.CSSProperties}
                onClick={reset}
            >
                <ImageIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
            </button>

            <div
                id={popoverId}
                ref={popoverRef}
                popover="auto"
                role="dialog"
                aria-label="Insert image"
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
                            type="text"
                            value={imageUrl}
                            placeholder=" "
                            className="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                        <label className="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                            Image URL
                        </label>
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            value={imageAlt}
                            placeholder=" "
                            className="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            onChange={(e) => setImageAlt(e.target.value)}
                        />
                        <label className="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                            Alt Text (optional)
                        </label>
                    </div>
                    {!hideSize ? (
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={imageWidth}
                                    placeholder=" "
                                    className="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                                    onChange={(e) => setImageWidth(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && insert()}
                                />
                                <label className="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                                    Width
                                </label>
                            </div>
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={imageHeight}
                                    placeholder=" "
                                    className="peer w-full px-3 pt-4 pb-1 text-sm border border-slate-300 dark:border-zinc-600 rounded-md text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                                    onChange={(e) => setImageHeight(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && insert()}
                                />
                                <label className="absolute inset-s-3 top-1 text-[0.625rem] text-slate-500 dark:text-zinc-400 transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-[0.625rem]">
                                    Height
                                </label>
                            </div>
                        </div>
                    ) : null}
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            className="px-3 py-1 text-xs text-slate-600 dark:text-zinc-400 border-0 rounded-md cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-40 disabled:cursor-not-allowed"
                            disabled={!imageUrl}
                            onClick={insert}
                        >
                            Insert
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
});
