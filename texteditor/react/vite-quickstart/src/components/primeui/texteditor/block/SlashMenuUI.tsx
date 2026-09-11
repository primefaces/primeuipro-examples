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

export const SlashMenuUI = memo(function SlashMenuUI({ mode = 'simple' }: SlashMenuUIProps) {
    const { commands } = useSlashMenuContext();
    const { state } = useTextEditorContext();

    return (
        <div role="menu" className="text-editor-menu-content">
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.text()}>
                <TextIcon className="text-editor-menu-item-icon" />
                <span>Text</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.heading(1)}>
                <Heading1Icon className="text-editor-menu-item-icon" />
                <span>Heading 1</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.heading(2)}>
                <Heading2Icon className="text-editor-menu-item-icon" />
                <span>Heading 2</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.heading(3)}>
                <Heading3Icon className="text-editor-menu-item-icon" />
                <span>Heading 3</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.bulletList()}>
                <BulletListIcon className="text-editor-menu-item-icon" />
                <span>Bullet List</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.orderedList()}>
                <OrderedListIcon className="text-editor-menu-item-icon" />
                <span>Numbered List</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.checkList()}>
                <CheckListIcon className="text-editor-menu-item-icon" />
                <span>Check List</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.blockquote()}>
                <BlockquoteIcon className="text-editor-menu-item-icon" />
                <span>Blockquote</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.code()}>
                <CodeIcon className="text-editor-menu-item-icon" />
                <span>Code Block</span>
            </button>
            <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.divider()}>
                <HorizontalRuleIcon className="text-editor-menu-item-icon" />
                <span>Divider</span>
            </button>
            {mode === 'full' ? (
                <>
                    <button role="option" type="button" className="text-editor-menu-item" disabled={state?.hasImageUploadPlaceholder} onClick={() => commands.uploadImages()}>
                        <ImageIcon className="text-editor-menu-item-icon" />
                        <span>Image</span>
                    </button>
                    <button role="option" type="button" className="text-editor-menu-item" disabled={state?.hasDocumentUploadPlaceholder} onClick={() => commands.uploadDocuments()}>
                        <PaperClipIcon className="text-editor-menu-item-icon" />
                        <span>Document</span>
                    </button>
                    <button role="option" type="button" className="text-editor-menu-item" onClick={() => commands.table()}>
                        <TableIcon className="text-editor-menu-item-icon" />
                        <span>Table</span>
                    </button>
                </>
            ) : null}
        </div>
    );
});
