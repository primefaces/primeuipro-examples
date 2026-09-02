import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, input, model, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Times } from '@primeicons/angular/times';
import { Trash } from '@primeicons/angular/trash';
import type { DemoColumn, DemoTask, DemoTaskFormValue } from './data';

const priorityOptions = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' }
];

const fieldClass =
    'h-10 w-full rounded-md border border-surface-300 bg-transparent px-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-surface-700';

@Component({
    selector: 'app-task-editor-dialog',
    imports: [FormsModule, Times, Trash],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <dialog
            #dialog
            class="fixed inset-0 m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg border border-surface-200 bg-white p-0 text-surface-900 shadow-2xl backdrop:bg-black/45 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-50"
            (cancel)="$event.preventDefault(); closeDialog()"
            (close)="closeDialog()"
        >
            <div class="flex h-14 items-center justify-between border-b border-surface-200 px-5 dark:border-surface-700">
                <h2 class="m-0 text-base font-semibold">{{ isEditing() ? 'Edit task' : 'Add task' }}</h2>
                <button type="button" class="inline-flex size-8 items-center justify-center rounded-md hover:bg-surface-100 dark:hover:bg-surface-800" aria-label="Close" (click)="closeDialog()">
                    <svg data-p-icon="times" size="14" aria-hidden="true"></svg>
                </button>
            </div>
            <form (submit)="$event.preventDefault(); saveTask()">
                <div class="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                    <div class="sm:col-span-2">
                        <label for="task-title" class="mb-1.5 block text-sm font-medium">Title</label>
                        <input id="task-title" name="title" [class]="fieldClass" [ngModel]="draft().title" (ngModelChange)="patch({ title: $event })" />
                        @if (submitted() && !draft().title.trim()) {
                            <small class="mt-1 block text-red-600">Title is required.</small>
                        }
                    </div>
                    <div class="sm:col-span-2">
                        <label for="task-description" class="mb-1.5 block text-sm font-medium">Description</label>
                        <textarea
                            id="task-description"
                            name="description"
                            rows="3"
                            class="w-full resize-none rounded-md border border-surface-300 bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-surface-700"
                            [ngModel]="draft().description"
                            (ngModelChange)="patch({ description: $event })"
                        ></textarea>
                    </div>
                    <div>
                        <label for="task-column" class="mb-1.5 block text-sm font-medium">Column</label>
                        <select id="task-column" name="column" [class]="fieldClass" [ngModel]="draft().columnId" (ngModelChange)="patch({ columnId: $event })">
                            @for (column of columns(); track column.id) {
                                <option [value]="column.id">{{ column.label }}</option>
                            }
                        </select>
                    </div>
                    <div>
                        <label for="task-priority" class="mb-1.5 block text-sm font-medium">Priority</label>
                        <select id="task-priority" name="priority" [class]="fieldClass" [ngModel]="draft().priority" (ngModelChange)="patch({ priority: $event })">
                            @for (option of priorityOptions; track option.value) {
                                <option [value]="option.value">{{ option.label }}</option>
                            }
                        </select>
                    </div>
                    <div>
                        <label for="task-category" class="mb-1.5 block text-sm font-medium">Category</label>
                        <input id="task-category" name="category" placeholder="e.g. Design" [class]="fieldClass" [ngModel]="draft().category" (ngModelChange)="patch({ category: $event })" />
                    </div>
                    <div>
                        <label for="task-assignee" class="mb-1.5 block text-sm font-medium">Assignee</label>
                        <input id="task-assignee" name="assignee" placeholder="Full name" [class]="fieldClass" [ngModel]="draft().assignee" (ngModelChange)="patch({ assignee: $event })" />
                    </div>
                    <div>
                        <label for="task-due-date" class="mb-1.5 block text-sm font-medium">Due date</label>
                        <input id="task-due-date" name="dueDate" type="date" [class]="fieldClass" [ngModel]="draft().dueDate" (ngModelChange)="patch({ dueDate: $event })" />
                    </div>
                </div>
                <div class="flex items-center gap-2 border-t border-surface-200 px-5 py-4 dark:border-surface-700">
                    @if (isEditing()) {
                        <button type="button" class="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10" (click)="deleteTask()">
                            <svg data-p-icon="trash" size="12" aria-hidden="true"></svg>
                            Delete
                        </button>
                    }
                    <div class="ml-auto flex gap-2">
                        <button type="button" class="h-10 rounded-md border border-surface-300 px-4 text-sm font-semibold dark:border-surface-700" (click)="closeDialog()">Cancel</button>
                        <button type="submit" class="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-white dark:text-surface-950">{{ isEditing() ? 'Save changes' : 'Add task' }}</button>
                    </div>
                </div>
            </form>
        </dialog>
    `
})
export class TaskEditorDialog {
    readonly visible = model.required<boolean>();
    readonly task = input.required<DemoTask | null>();
    readonly columns = input.required<DemoColumn[]>();

    readonly save = output<DemoTaskFormValue>();
    readonly delete = output<string>();

    protected readonly priorityOptions = priorityOptions;
    protected readonly fieldClass = fieldClass;
    protected readonly submitted = signal(false);
    protected readonly draft = signal<DemoTaskFormValue>({ title: '', description: '', columnId: '', category: '', priority: 'medium', assignee: '', dueDate: '' });

    protected readonly isEditing = computed(() => this.task() !== null);

    private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

    constructor() {
        effect(() => {
            const element = this.dialog().nativeElement;

            if (this.visible()) {
                this.resetDraft();

                if (!element.open) element.showModal();
            } else if (element.open) {
                element.close();
            }
        });
    }

    protected patch(value: Partial<DemoTaskFormValue>): void {
        this.draft.update((current) => ({ ...current, ...value }));
    }

    protected closeDialog(): void {
        this.visible.set(false);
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
        this.closeDialog();
    }

    protected deleteTask(): void {
        const task = this.task();

        if (!task) return;

        this.delete.emit(task.id);
        this.closeDialog();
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
                : { title: '', description: '', columnId: this.columns()[0]?.id ?? '', category: '', priority: 'medium', assignee: '', dueDate: '' }
        );
    }
}
