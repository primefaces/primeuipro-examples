import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Times as TimesIcon } from '@primeicons/react/times';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import type { DemoColumn, DemoTask, DemoTaskFormValue } from '@/demo/taskboard/data';

export interface TaskEditorDialogProps {
    visible: boolean;
    onVisibleChange: (value: boolean) => void;
    task: DemoTask | null;
    columns: DemoColumn[];
    onSave: (value: DemoTaskFormValue) => void;
    onDelete: (id: string) => void;
}

const priorityOptions = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' }
];

const fieldClass = 'h-10 w-full rounded-md border border-surface-300 bg-transparent px-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-surface-700';

const emptyDraft: DemoTaskFormValue = { title: '', description: '', columnId: '', category: '', priority: 'medium', assignee: '', dueDate: '' };

export default function TaskEditorDialog({ visible, onVisibleChange, task, columns, onSave, onDelete }: TaskEditorDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const isEditing = task !== null;
    const [submitted, setSubmitted] = useState(false);
    const [draft, setDraft] = useState<DemoTaskFormValue>(emptyDraft);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (visible) {
            setSubmitted(false);
            setDraft(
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
                    : { ...emptyDraft, columnId: String(columns[0]?.id ?? '') }
            );

            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [visible, task]);

    function patch(value: Partial<DemoTaskFormValue>) {
        setDraft((current) => ({ ...current, ...value }));
    }

    function closeDialog() {
        onVisibleChange(false);
    }

    function saveTask() {
        setSubmitted(true);

        if (!draft.title.trim()) return;

        onSave({ ...draft, title: draft.title.trim(), description: draft.description.trim(), category: draft.category.trim() || 'General', assignee: draft.assignee.trim() });
        closeDialog();
    }

    function deleteTask() {
        if (!task) return;

        onDelete(task.id);
        closeDialog();
    }

    return (
        <dialog
            ref={dialogRef}
            className="fixed inset-0 m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg border border-surface-200 bg-white p-0 text-surface-900 shadow-2xl backdrop:bg-black/45 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-50"
            onCancel={(event) => {
                event.preventDefault();
                closeDialog();
            }}
            onClose={closeDialog}
        >
            <div className="flex h-14 items-center justify-between border-b border-surface-200 px-5 dark:border-surface-700">
                <h2 className="m-0 text-base font-semibold">{isEditing ? 'Edit task' : 'Add task'}</h2>
                <button type="button" className="inline-flex size-8 items-center justify-center rounded-md hover:bg-surface-100 dark:hover:bg-surface-800" aria-label="Close" onClick={closeDialog}>
                    <TimesIcon size={14} aria-hidden="true" />
                </button>
            </div>
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    saveTask();
                }}
            >
                <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label htmlFor="task-title" className="mb-1.5 block text-sm font-medium">Title</label>
                        <input id="task-title" className={fieldClass} value={draft.title} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ title: event.target.value })} />
                        {submitted && !draft.title.trim() ? <small className="mt-1 block text-red-600">Title is required.</small> : null}
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="task-description" className="mb-1.5 block text-sm font-medium">Description</label>
                        <textarea
                            id="task-description"
                            rows={3}
                            className="w-full resize-none rounded-md border border-surface-300 bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-surface-700"
                            value={draft.description}
                            onChange={(event: ChangeEvent<HTMLTextAreaElement>) => patch({ description: event.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="task-column" className="mb-1.5 block text-sm font-medium">Column</label>
                        <select id="task-column" className={fieldClass} value={String(draft.columnId)} onChange={(event: ChangeEvent<HTMLSelectElement>) => patch({ columnId: event.target.value })}>
                            {columns.map((column) => (
                                <option key={column.id} value={column.id}>
                                    {column.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="task-priority" className="mb-1.5 block text-sm font-medium">Priority</label>
                        <select id="task-priority" className={fieldClass} value={draft.priority} onChange={(event: ChangeEvent<HTMLSelectElement>) => patch({ priority: event.target.value as DemoTaskFormValue['priority'] })}>
                            {priorityOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="task-category" className="mb-1.5 block text-sm font-medium">Category</label>
                        <input id="task-category" className={fieldClass} placeholder="e.g. Design" value={draft.category} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ category: event.target.value })} />
                    </div>
                    <div>
                        <label htmlFor="task-assignee" className="mb-1.5 block text-sm font-medium">Assignee</label>
                        <input id="task-assignee" className={fieldClass} placeholder="Full name" value={draft.assignee} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ assignee: event.target.value })} />
                    </div>
                    <div>
                        <label htmlFor="task-due-date" className="mb-1.5 block text-sm font-medium">Due date</label>
                        <input id="task-due-date" type="date" className={fieldClass} value={draft.dueDate} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ dueDate: event.target.value })} />
                    </div>
                </div>
                <div className="flex items-center gap-2 border-t border-surface-200 px-5 py-4 dark:border-surface-700">
                    {isEditing ? (
                        <button type="button" className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10" onClick={deleteTask}>
                            <TrashIcon size={12} aria-hidden="true" />
                            Delete
                        </button>
                    ) : null}
                    <div className="ml-auto flex gap-2">
                        <button type="button" className="h-10 rounded-md border border-surface-300 px-4 text-sm font-semibold dark:border-surface-700" onClick={closeDialog}>
                            Cancel
                        </button>
                        <button type="submit" className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-white dark:text-surface-950">
                            {isEditing ? 'Save changes' : 'Add task'}
                        </button>
                    </div>
                </div>
            </form>
        </dialog>
    );
}
