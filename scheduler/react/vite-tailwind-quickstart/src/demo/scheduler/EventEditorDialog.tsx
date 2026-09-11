import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Times as TimesIcon } from '@primeicons/react/times';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import type { SchedulerEvent, SchedulerResource } from '@primeui/react-scheduler';

export interface EventFormValue {
    title: string;
    start: Date;
    end: Date;
    resourceId: string;
    color: string;
}

export interface EventEditorDialogProps {
    visible: boolean;
    onVisibleChange: (value: boolean) => void;
    event: SchedulerEvent | null;
    resources: SchedulerResource[];
    defaultStart: Date;
    onSave: (value: EventFormValue) => void;
    onDelete: (event: SchedulerEvent) => void;
}

interface EventDraft {
    title: string;
    start: string;
    end: string;
    resourceId: string;
    color: string;
}

const colors = [
    { label: 'Blue', value: 'rgb(37 99 235)' },
    { label: 'Green', value: 'rgb(5 150 105)' },
    { label: 'Purple', value: 'rgb(147 51 234)' },
    { label: 'Orange', value: 'rgb(234 88 12)' }
];

const fieldClass = 'h-10 w-full rounded-md border border-surface-300 bg-transparent px-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-surface-700';

function toLocalInput(value: Date) {
    const offset = value.getTimezoneOffset() * 60000;

    return new Date(value.getTime() - offset).toISOString().slice(0, 16);
}

export default function EventEditorDialog({ visible, onVisibleChange, event, resources, defaultStart, onSave, onDelete }: EventEditorDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const isEditing = event !== null;

    function emptyDraft(): EventDraft {
        const start = new Date(defaultStart);

        start.setHours(9, 0, 0, 0);

        return {
            title: '',
            start: toLocalInput(start),
            end: toLocalInput(new Date(start.getTime() + 60 * 60 * 1000)),
            resourceId: String(resources[0]?.id ?? ''),
            color: colors[0].value
        };
    }

    const [submitted, setSubmitted] = useState(false);
    const [draft, setDraft] = useState<EventDraft>(emptyDraft);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (visible) {
            setSubmitted(false);

            if (event) {
                const start = event.start ? new Date(event.start) : new Date(defaultStart);

                setDraft({
                    title: event.title,
                    start: toLocalInput(start),
                    end: toLocalInput(event.end ? new Date(event.end) : new Date(start.getTime() + 60 * 60 * 1000)),
                    resourceId: String(event.resourceId ?? resources[0]?.id ?? ''),
                    color: event.color ?? colors[0].value
                });
            } else {
                setDraft(emptyDraft());
            }

            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [visible, event]);

    const canSave = draft.title.trim().length > 0 && new Date(draft.end) > new Date(draft.start);

    function patch(value: Partial<EventDraft>) {
        setDraft((current) => ({ ...current, ...value }));
    }

    function closeDialog() {
        onVisibleChange(false);
    }

    function saveEvent() {
        setSubmitted(true);

        if (!canSave) return;

        onSave({ title: draft.title.trim(), start: new Date(draft.start), end: new Date(draft.end), resourceId: draft.resourceId, color: draft.color });
        closeDialog();
    }

    function deleteEvent() {
        if (!event) return;

        onDelete(event);
        closeDialog();
    }

    return (
        <dialog
            ref={dialogRef}
            className="fixed inset-0 m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg border border-surface-200 bg-white p-0 text-surface-900 shadow-2xl backdrop:bg-black/45 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-50"
            onCancel={(nativeEvent) => {
                nativeEvent.preventDefault();
                closeDialog();
            }}
            onClose={closeDialog}
        >
            <div className="flex h-14 items-center justify-between border-b border-surface-200 px-5 dark:border-surface-700">
                <h2 className="m-0 text-base font-semibold">{isEditing ? 'Edit event' : 'Add event'}</h2>
                <button type="button" className="inline-flex size-8 items-center justify-center rounded-md hover:bg-surface-100 dark:hover:bg-surface-800" aria-label="Close" onClick={closeDialog}>
                    <TimesIcon size={14} aria-hidden="true" />
                </button>
            </div>
            <form
                onSubmit={(submitEvent) => {
                    submitEvent.preventDefault();
                    saveEvent();
                }}
            >
                <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label htmlFor="event-title" className="mb-1.5 block text-sm font-medium">Title</label>
                        <input id="event-title" className={fieldClass} value={draft.title} onChange={(changeEvent: ChangeEvent<HTMLInputElement>) => patch({ title: changeEvent.target.value })} />
                        {submitted && !draft.title.trim() ? <small className="mt-1 block text-red-600">Title is required.</small> : null}
                    </div>
                    <div>
                        <label htmlFor="event-start" className="mb-1.5 block text-sm font-medium">Start</label>
                        <input id="event-start" type="datetime-local" className={fieldClass} value={draft.start} onChange={(changeEvent: ChangeEvent<HTMLInputElement>) => patch({ start: changeEvent.target.value })} />
                    </div>
                    <div>
                        <label htmlFor="event-end" className="mb-1.5 block text-sm font-medium">End</label>
                        <input id="event-end" type="datetime-local" className={fieldClass} value={draft.end} onChange={(changeEvent: ChangeEvent<HTMLInputElement>) => patch({ end: changeEvent.target.value })} />
                    </div>
                    <div>
                        <label htmlFor="event-resource" className="mb-1.5 block text-sm font-medium">Resource</label>
                        <select id="event-resource" className={fieldClass} value={draft.resourceId} onChange={(changeEvent: ChangeEvent<HTMLSelectElement>) => patch({ resourceId: changeEvent.target.value })}>
                            {resources.map((resource) => (
                                <option key={resource.id} value={resource.id}>
                                    {resource.title}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="event-color" className="mb-1.5 block text-sm font-medium">Color</label>
                        <select id="event-color" className={fieldClass} value={draft.color} onChange={(changeEvent: ChangeEvent<HTMLSelectElement>) => patch({ color: changeEvent.target.value })}>
                            {colors.map((color) => (
                                <option key={color.value} value={color.value}>
                                    {color.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    {submitted && !canSave ? <small className="sm:col-span-2 text-red-600">Enter a title and keep the end after the start.</small> : null}
                </div>
                <div className="flex items-center gap-2 border-t border-surface-200 px-5 py-4 dark:border-surface-700">
                    {isEditing ? (
                        <button type="button" className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10" onClick={deleteEvent}>
                            <TrashIcon size={12} aria-hidden="true" />
                            Delete
                        </button>
                    ) : null}
                    <div className="ml-auto flex gap-2">
                        <button type="button" className="h-10 rounded-md border border-surface-300 px-4 text-sm font-semibold dark:border-surface-700" onClick={closeDialog}>
                            Cancel
                        </button>
                        <button type="submit" className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-white dark:text-surface-950">
                            {isEditing ? 'Save changes' : 'Add event'}
                        </button>
                    </div>
                </div>
            </form>
        </dialog>
    );
}
