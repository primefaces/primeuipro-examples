import { useEffect, useState, type ChangeEvent, type ReactNode } from 'react';
import { ChevronDown as ChevronDownIcon } from '@primeicons/react/chevron-down';
import { Times as TimesIcon } from '@primeicons/react/times';
import { Trash as TrashIcon } from '@primeicons/react/trash';
import { Button } from '@primereact/ui/button';
import { DatePicker } from '@primereact/ui/datepicker';
import { Dialog } from '@primereact/ui/dialog';
import { InputText } from '@primereact/ui/inputtext';
import { Select } from '@primereact/ui/select';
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

const colorOptions = [
    { label: 'Blue', value: 'rgb(37 99 235)' },
    { label: 'Green', value: 'rgb(5 150 105)' },
    { label: 'Purple', value: 'rgb(147 51 234)' },
    { label: 'Orange', value: 'rgb(234 88 12)' }
];

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
    return (
        <div>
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

function formatPickerValue(value: Date) {
    return value.toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
}

function DateTimeField({ id, value, onChange }: { id: string; value: Date; onChange: (value: Date) => void }) {
    return (
        <DatePicker.Root
            appendTo="self"
            fluid
            showTime
            hourFormat="12"
            defaultValue={value}
            onValueChange={(event: { value?: unknown }) => {
                if (event.value instanceof Date) onChange(event.value);
            }}
        >
            <DatePicker.Input id={id} className="p-inputtext p-component" defaultValue={formatPickerValue(value)} />
            <DatePicker.Portal>
                <DatePicker.Positioner>
                    <DatePicker.Popup>
                        <DatePicker.Calendar>
                            <DatePicker.Header>
                                <DatePicker.Prev />
                                <DatePicker.Title>
                                    <DatePicker.SelectMonth />
                                    <DatePicker.SelectYear />
                                    <DatePicker.Decade />
                                </DatePicker.Title>
                                <DatePicker.Next />
                            </DatePicker.Header>
                            <DatePicker.Table>
                                <DatePicker.TableHead />
                                <DatePicker.TableBody />
                            </DatePicker.Table>
                        </DatePicker.Calendar>
                        <DatePicker.Time>
                            <DatePicker.Picker type="hour">
                                <DatePicker.Increment />
                                <DatePicker.Hour />
                                <DatePicker.Decrement />
                            </DatePicker.Picker>
                            <DatePicker.Separator />
                            <DatePicker.Picker type="minute">
                                <DatePicker.Increment />
                                <DatePicker.Minute />
                                <DatePicker.Decrement />
                            </DatePicker.Picker>
                            <DatePicker.Picker type="ampm">
                                <DatePicker.Increment />
                                <DatePicker.AmPm />
                                <DatePicker.Decrement />
                            </DatePicker.Picker>
                        </DatePicker.Time>
                    </DatePicker.Popup>
                </DatePicker.Positioner>
            </DatePicker.Portal>
        </DatePicker.Root>
    );
}

function asDate(value: Date | string | undefined, fallback: Date) {
    if (!value) return new Date(fallback);

    return value instanceof Date ? new Date(value) : new Date(value);
}

export default function EventEditorDialog({ visible, onVisibleChange, event, resources, defaultStart, onSave, onDelete }: EventEditorDialogProps) {
    const isEditing = event !== null;

    function emptyDraft(): EventFormValue {
        const start = new Date(defaultStart);

        start.setHours(9, 0, 0, 0);

        return { title: '', start, end: new Date(start.getTime() + 60 * 60 * 1000), resourceId: String(resources[0]?.id ?? ''), color: colorOptions[0].value };
    }

    const [submitted, setSubmitted] = useState(false);
    const [draft, setDraft] = useState<EventFormValue>(emptyDraft);

    useEffect(() => {
        if (!visible) return;

        setSubmitted(false);

        if (!event) {
            setDraft(emptyDraft());

            return;
        }

        const start = asDate(event.start, defaultStart);

        setDraft({
            title: event.title,
            start,
            end: asDate(event.end, new Date(start.getTime() + 60 * 60 * 1000)),
            resourceId: String(event.resourceId ?? resources[0]?.id ?? ''),
            color: event.color ?? colorOptions[0].value
        });
    }, [visible, event]);

    const canSave = draft.title.trim().length > 0 && draft.end.getTime() > draft.start.getTime();

    function patch(value: Partial<EventFormValue>) {
        setDraft((current) => ({ ...current, ...value }));
    }

    function saveEvent() {
        setSubmitted(true);

        if (!canSave) return;

        onSave({ ...draft, title: draft.title.trim() });
        onVisibleChange(false);
    }

    function deleteEvent() {
        if (!event) return;

        onDelete(event);
        onVisibleChange(false);
    }

    return (
        <Dialog.Root modal blockScroll open={visible} onOpenChange={(event: { value?: boolean }) => onVisibleChange(Boolean(event.value))}>
            <Dialog.Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Popup className="!w-[min(36rem,calc(100vw-2rem))]">
                        <Dialog.Header>
                            <Dialog.Title>{isEditing ? 'Edit event' : 'Add event'}</Dialog.Title>
                            <Dialog.HeaderActions>
                                <Dialog.Close as={Button} iconOnly rounded severity="secondary" variant="text" aria-label="Close">
                                    <TimesIcon aria-hidden="true" />
                                </Dialog.Close>
                            </Dialog.HeaderActions>
                        </Dialog.Header>

                        <Dialog.Content>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <Field label="Title" htmlFor="event-title">
                                        <InputText id="event-title" fluid invalid={submitted && !draft.title.trim()} value={draft.title} onChange={(changeEvent: ChangeEvent<HTMLInputElement>) => patch({ title: changeEvent.target.value })} autoFocus />
                                    </Field>
                                    {submitted && !draft.title.trim() ? <small className="mt-1 block text-red-600 dark:text-red-400">Title is required.</small> : null}
                                </div>

                                <Field label="Start" htmlFor="event-start">
                                    <DateTimeField id="event-start" value={draft.start} onChange={(value) => patch({ start: value })} />
                                </Field>
                                <Field label="End" htmlFor="event-end">
                                    <DateTimeField id="event-end" value={draft.end} onChange={(value) => patch({ end: value })} />
                                </Field>

                                <Field label="Resource" htmlFor="event-resource">
                                    <SelectField id="event-resource" options={resources as unknown as Record<string, unknown>[]} optionLabel="title" optionValue="id" value={draft.resourceId} onChange={(value) => patch({ resourceId: value })} />
                                </Field>
                                <Field label="Color" htmlFor="event-color">
                                    <SelectField id="event-color" options={colorOptions as unknown as Record<string, unknown>[]} optionLabel="label" optionValue="value" value={draft.color} onChange={(value) => patch({ color: value })} />
                                </Field>

                                {submitted && !canSave ? <small className="sm:col-span-2 text-red-600 dark:text-red-400">Enter a title and keep the end time after the start time.</small> : null}
                            </div>
                        </Dialog.Content>

                        <Dialog.Footer>
                            <div className="flex w-full flex-wrap items-center justify-between gap-2">
                                {isEditing ? (
                                    <Button type="button" size="small" severity="danger" variant="text" onClick={deleteEvent}>
                                        <TrashIcon size={12} aria-hidden="true" />
                                        <span>Delete</span>
                                    </Button>
                                ) : null}
                                <div className="ml-auto flex gap-2">
                                    <Button type="button" size="small" severity="secondary" variant="outlined" onClick={() => onVisibleChange(false)}>
                                        Cancel
                                    </Button>
                                    <Button type="button" size="small" onClick={saveEvent}>
                                        {isEditing ? 'Save changes' : 'Add event'}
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
