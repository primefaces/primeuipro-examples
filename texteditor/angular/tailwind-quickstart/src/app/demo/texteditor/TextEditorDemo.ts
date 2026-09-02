import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TextEditorModule } from '@primeui/angular-texteditor';
import { TextEditorUIModule } from '@/components/primeui/texteditor';

const initialContent =
    '<h1>Product launch brief</h1><p>Use this document to align the team before launch. Edit the content, apply formatting, or add a checklist from the toolbar.</p><h2>Launch goals</h2><ul><li>Make onboarding clear for new customers</li><li>Give support teams an accurate release summary</li><li>Track final launch tasks in one place</li></ul><blockquote><p>Keep this quickstart focused, then replace the sample document with your own data.</p></blockquote>';

@Component({
    selector: 'app-text-editor-demo',
    imports: [TextEditorModule, TextEditorUIModule],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    template: `
        <p-text-editor-root [(value)]="content" ariaLabel="Product launch brief editor" placeholder="Start writing...">
            <p-text-editor-toolbar>
                <toolbar-ui />
            </p-text-editor-toolbar>
            <p-text-editor-content checklistPlaceholder="To-do" />
        </p-text-editor-root>
    `
})
export class TextEditorDemo {
    readonly content = signal(initialContent);
}
