import { useState } from 'react';
import { TextEditor } from '@primeui/react-texteditor';
import { ToolbarUI } from '@/components/primeui/texteditor';

const initialContent =
    '<h1>Product launch brief</h1><p>Use this document to align the team before launch. Edit the content, apply formatting, or add a checklist from the toolbar.</p><h2>Launch goals</h2><ul><li>Make onboarding clear for new customers</li><li>Give support teams an accurate release summary</li><li>Track final launch tasks in one place</li></ul><blockquote><p>Keep this quickstart focused, then replace the sample document with your own data.</p></blockquote>';

export default function TextEditorDemo() {
    const [content, setContent] = useState(initialContent);

    return (
        <TextEditor.Root value={content} onValueChange={setContent} ariaLabel="Product launch brief editor" placeholder="Start writing...">
            <TextEditor.Toolbar>
                <ToolbarUI />
            </TextEditor.Toolbar>
            <TextEditor.Content checklistPlaceholder="To-do" />
        </TextEditor.Root>
    );
}
