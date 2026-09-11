import { useEffect, useState, type ChangeEvent, type ReactNode } from 'react';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { Times as TimesIcon } from '@primeicons/react/times';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import { Button } from '@primereact/ui/button';
import { Dialog } from '@primereact/ui/dialog';
import { InputText } from '@primereact/ui/inputtext';
import { Select } from '@primereact/ui/select';
import { Textarea } from '@primereact/ui/textarea';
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

function Field({ label, htmlFor, className, children }: { label: string; htmlFor: string; className?: string; children: ReactNode }) {
    return (
        <div className={className}>
            <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-[var(--app-text)]">
                {label}
            </label>
            {children}
        </div>
    );
}

function SelectField({ id, options, optionLabel, optionValue, value, onChange }: { id: string; options: Record<string, unknown>[]; optionLabel: string; optionValue: string; value: string; onChange: (value: string) => void }) {
    return (
        <Select.Root fluid options={options} optionLabel={optionLabel} optionValue={optionValue} value={value} onValueChange={(event: { value?: unknown }) => onChange(String(event.value ?? value))}>
            <Select.Trigger id={id}>
                <Select.Value />
                <Select.Indicator>
                    <ChevronDownIcon aria-hidden="true" />
                </Select.Indicator>
            </Select.Trigger>
            <Select.Portal>
                <Select.Positioner>
                    <Select.Popup>
                        <Select.List />
                    </Select.Popup>
                </Select.Positioner>
            </Select.Portal>
        </Select.Root>
    );
}

const emptyDraft: DemoTaskFormValue = { title: '', description: '', columnId: '', category: '', priority: 'medium', assignee: '', dueDate: '' };

export default function TaskEditorDialog({ visible, onVisibleChange, task, columns, onSave, onDelete }: TaskEditorDialogProps) {
    const isEditing = task !== null;
    const [submitted, setSubmitted] = useState(false);
    const [draft, setDraft] = useState<DemoTaskFormValue>(emptyDraft);

    useEffect(() => {
        if (!visible) return;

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
    }, [visible, task]);

    function patch(value: Partial<DemoTaskFormValue>) {
        setDraft((current) => ({ ...current, ...value }));
    }

    function saveTask() {
        setSubmitted(true);

        if (!draft.title.trim()) return;

        onSave({ ...draft, title: draft.title.trim(), description: draft.description.trim(), category: draft.category.trim() || 'General', assignee: draft.assignee.trim() });
        onVisibleChange(false);
    }

    function deleteTask() {
        if (!task) return;

        onDelete(task.id);
        onVisibleChange(false);
    }

    return (
        <Dialog.Root modal blockScroll open={visible} onOpenChange={(event: { value?: boolean }) => onVisibleChange(Boolean(event.value))}>
            <Dialog.Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Popup className="!w-[min(36rem,calc(100vw-2rem))]">
                        <Dialog.Header>
                            <Dialog.Title>{isEditing ? 'Edit task' : 'Add task'}</Dialog.Title>
                            <Dialog.HeaderActions>
                                <Dialog.Close as={Button} iconOnly rounded severity="secondary" variant="text" aria-label="Close">
                                    <TimesIcon aria-hidden="true" />
                                </Dialog.Close>
                            </Dialog.HeaderActions>
                        </Dialog.Header>

                        <Dialog.Content>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <Field label="Title" htmlFor="task-title" className="sm:col-span-2">
                                    <InputText id="task-title" fluid invalid={submitted && !draft.title.trim()} value={draft.title} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ title: event.target.value })} autoFocus />
                                    {submitted && !draft.title.trim() ? <small className="mt-1 block text-red-600 dark:text-red-400">Title is required.</small> : null}
                                </Field>

                                <Field label="Description" htmlFor="task-description" className="sm:col-span-2">
                                    <Textarea id="task-description" fluid rows={3} className="resize-none" value={draft.description} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => patch({ description: event.target.value })} />
                                </Field>

                                <Field label="Column" htmlFor="task-column">
                                    <SelectField id="task-column" options={columns as unknown as Record<string, unknown>[]} optionLabel="label" optionValue="id" value={String(draft.columnId)} onChange={(value) => patch({ columnId: value })} />
                                </Field>
                                <Field label="Priority" htmlFor="task-priority">
                                    <SelectField id="task-priority" options={priorityOptions as unknown as Record<string, unknown>[]} optionLabel="label" optionValue="value" value={draft.priority} onChange={(value) => patch({ priority: value as DemoTaskFormValue['priority'] })} />
                                </Field>

                                <Field label="Category" htmlFor="task-category">
                                    <InputText id="task-category" fluid placeholder="e.g. Design" value={draft.category} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ category: event.target.value })} />
                                </Field>
                                <Field label="Assignee" htmlFor="task-assignee">
                                    <InputText id="task-assignee" fluid placeholder="Full name" value={draft.assignee} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ assignee: event.target.value })} />
                                </Field>

                                <Field label="Due date" htmlFor="task-due-date">
                                    <InputText id="task-due-date" fluid type="date" value={draft.dueDate} onChange={(event: ChangeEvent<HTMLInputElement>) => patch({ dueDate: event.target.value })} />
                                </Field>
                            </div>
                        </Dialog.Content>

                        <Dialog.Footer>
                            <div className="flex w-full flex-wrap items-center justify-between gap-2">
                                {isEditing ? (
                                    <Button type="button" size="small" severity="danger" variant="text" onClick={deleteTask}>
                                        <TrashIcon size={12} aria-hidden="true" />
                                        <span>Delete</span>
                                    </Button>
                                ) : null}
                                <div className="ml-auto flex gap-2">
                                    <Button type="button" size="small" severity="secondary" variant="outlined" onClick={() => onVisibleChange(false)}>
                                        Cancel
                                    </Button>
                                    <Button type="button" size="small" onClick={saveTask}>
                                        {isEditing ? 'Save changes' : 'Add task'}
                                    </Button>
                                </div>
                            </div>
                        </Dialog.Footer>
                    </Dialog.Popup>
                </Dialog.Positioner>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
