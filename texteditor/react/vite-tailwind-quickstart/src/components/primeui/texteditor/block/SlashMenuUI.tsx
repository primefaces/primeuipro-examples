import { BlockQuote as BlockquoteIcon } from '@primeicons/react/block-quote';
import { Code as CodeIcon } from '@primeicons/react/code';
import { Heading1 as Heading1Icon } from '@primeicons/react/heading-1';
import { Heading2 as Heading2Icon } from '@primeicons/react/heading-2';
import { Heading3 as Heading3Icon } from '@primeicons/react/heading-3';
import { HorizontalRule as HorizontalRuleIcon } from '@primeicons/react/horizontal-rule';
import { Image as ImageIcon } from '@primeicons/react/image';
import { List as BulletListIcon } from '@primeicons/react/list';
import { ListCheck as CheckListIcon } from '@primeicons/react/list-check';
import { ListOl as OrderedListIcon } from '@primeicons/react/list-ol';
import { Paperclip as PaperClipIcon } from '@primeicons/react/paperclip';
import { Table as TableIcon } from '@primeicons/react/table';
import { Text as TextIcon } from '@primeicons/react/text';
import { useSlashMenuContext, useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export interface SlashMenuUIProps {
    mode?: 'simple' | 'full';
}

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';

export const SlashMenuUI = memo(function SlashMenuUI({ mode = 'simple' }: SlashMenuUIProps) {
    const { commands } = useSlashMenuContext();
    const { state } = useTextEditorContext();

    return (
        <div role="menu" className="flex flex-col py-1 min-w-40">
            <button type="button" role="option" className={ITEM} onClick={() => commands.text()}>
                <TextIcon className={ICON} />
                <span>Text</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.heading(1)}>
                <Heading1Icon className={ICON} />
                <span>Heading 1</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.heading(2)}>
                <Heading2Icon className={ICON} />
                <span>Heading 2</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.heading(3)}>
                <Heading3Icon className={ICON} />
                <span>Heading 3</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.bulletList()}>
                <BulletListIcon className={ICON} />
                <span>Bullet List</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.orderedList()}>
                <OrderedListIcon className={ICON} />
                <span>Numbered List</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.checkList()}>
                <CheckListIcon className={ICON} />
                <span>Check List</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.blockquote()}>
                <BlockquoteIcon className={ICON} />
                <span>Blockquote</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.code()}>
                <CodeIcon className={ICON} />
                <span>Code Block</span>
            </button>
            <button type="button" role="option" className={ITEM} onClick={() => commands.divider()}>
                <HorizontalRuleIcon className={ICON} />
                <span>Divider</span>
            </button>
            {mode === 'full' ? (
                <>
                    <button role="option" type="button" className={`${ITEM} disabled:opacity-40 disabled:pointer-events-none`} disabled={state?.hasImageUploadPlaceholder} onClick={() => commands.uploadImages()}>
                        <ImageIcon className={ICON} />
                        <span>Image</span>
                    </button>
                    <button role="option" type="button" className={`${ITEM} disabled:opacity-40 disabled:pointer-events-none`} disabled={state?.hasDocumentUploadPlaceholder} onClick={() => commands.uploadDocuments()}>
                        <PaperClipIcon className={ICON} />
                        <span>Document</span>
                    </button>
                    <button role="option" type="button" className={ITEM} onClick={() => commands.table()}>
                        <TableIcon className={ICON} />
                        <span>Table</span>
                    </button>
                </>
            ) : null}
        </div>
    );
});
