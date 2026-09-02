import { ChangeDetectionStrategy, Component, computed, effect, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Trash } from '@primeicons/angular/trash';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import type { DemoColumn, DemoTask, DemoTaskFormValue } from './data';

const priorityOptions = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' }
];

@Component({
    selector: 'app-task-editor-dialog',
    imports: [Button, Dialog, FormsModule, InputText, Select, Textarea, Trash],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <p-dialog [(visible)]="visible" [modal]="true" [header]="isEditing() ? 'Edit task' : 'Add task'" [style]="{ width: 'min(36rem, calc(100vw - 2rem))' }">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div class="sm:col-span-2">
                    <label for="task-title" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Title</label>
                    <input pInputText id="task-title" class="w-full" [invalid]="submitted() && !draft().title.trim()" [ngModel]="draft().title" (ngModelChange)="patch({ title: $event })" autofocus />
                    @if (submitted() && !draft().title.trim()) {
                        <small class="mt-1 block text-red-600 dark:text-red-400">Title is required.</small>
                    }
                </div>

                <div class="sm:col-span-2">
                    <label for="task-description" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Description</label>
                    <textarea pTextarea id="task-description" rows="3" class="w-full resize-none" [ngModel]="draft().description" (ngModelChange)="patch({ description: $event })"></textarea>
                </div>

                <div>
                    <label for="task-column" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Column</label>
                    <p-select inputId="task-column" class="w-full" [options]="columns()" optionLabel="label" optionValue="id" [ngModel]="draft().columnId" (ngModelChange)="patch({ columnId: $event })" />
                </div>

                <div>
                    <label for="task-priority" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Priority</label>
                    <p-select inputId="task-priority" class="w-full" [options]="priorityOptions" optionLabel="label" optionValue="value" [ngModel]="draft().priority" (ngModelChange)="patch({ priority: $event })" />
                </div>

                <div>
                    <label for="task-category" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Category</label>
                    <input pInputText id="task-category" class="w-full" placeholder="e.g. Design" [ngModel]="draft().category" (ngModelChange)="patch({ category: $event })" />
                </div>

                <div>
                    <label for="task-assignee" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Assignee</label>
                    <input pInputText id="task-assignee" class="w-full" placeholder="Full name" [ngModel]="draft().assignee" (ngModelChange)="patch({ assignee: $event })" />
                </div>

                <div>
                    <label for="task-due-date" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Due date</label>
                    <input pInputText id="task-due-date" type="date" class="w-full" [ngModel]="draft().dueDate" (ngModelChange)="patch({ dueDate: $event })" />
                </div>
            </div>

            <ng-template #footer>
                <div class="flex w-full flex-wrap items-center justify-between gap-2">
                    @if (isEditing()) {
                        <p-button type="button" size="small" severity="danger" variant="text" label="Delete" (onClick)="deleteTask()">
                            <svg data-p-icon="trash" size="12" aria-hidden="true"></svg>
                        </p-button>
                    }
                    <div class="ml-auto flex gap-2">
                        <p-button type="button" size="small" severity="secondary" variant="outlined" label="Cancel" (onClick)="visible.set(false)" />
                        <p-button type="button" size="small" [label]="isEditing() ? 'Save changes' : 'Add task'" (onClick)="saveTask()" />
                    </div>
                </div>
            </ng-template>
        </p-dialog>
    `
})
export class TaskEditorDialog {
    readonly visible = model.required<boolean>();
    readonly task = input.required<DemoTask | null>();
    readonly columns = input.required<DemoColumn[]>();

    readonly save = output<DemoTaskFormValue>();
    readonly delete = output<string>();

    protected readonly priorityOptions = priorityOptions;
    protected readonly submitted = signal(false);
    protected readonly draft = signal<DemoTaskFormValue>({ title: '', description: '', columnId: '', category: '', priority: 'medium', assignee: '', dueDate: '' });

    protected readonly isEditing = computed(() => this.task() !== null);

    constructor() {
        effect(() => {
            if (this.visible()) {
                this.resetDraft();
            }
        });
    }

    protected patch(value: Partial<DemoTaskFormValue>): void {
        this.draft.update((current) => ({ ...current, ...value }));
    }

    protected saveTask(): void {
        this.submitted.set(true);

        const value = this.draft();

        if (!value.title.trim()) return;

        this.save.emit({
            ...value,
            title: value.title.trim(),
            description: value.description.trim(),
            category: value.category.trim() || 'General',
            assignee: value.assignee.trim()
        });
        this.visible.set(false);
    }

    protected deleteTask(): void {
        const task = this.task();

        if (!task) return;

        this.delete.emit(task.id);
        this.visible.set(false);
    }

    private resetDraft(): void {
        this.submitted.set(false);

        const task = this.task();

        this.draft.set(
            task
                ? {
                      title: task.title,
                      description: task.description ?? '',
                      columnId: task.columnId,
                      category: task.category,
                      priority: task.priority,
                      assignee: task.assignee,
                      dueDate: task.dueDate
                  }
                : this.emptyDraft()
        );
    }

    private emptyDraft(): DemoTaskFormValue {
        return {
            title: '',
            description: '',
            columnId: this.columns()[0]?.id ?? '',
            category: '',
            priority: 'medium',
            assignee: '',
            dueDate: ''
        };
    }
}
