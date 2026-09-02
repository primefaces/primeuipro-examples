import { ChangeDetectionStrategy, Component, computed, effect, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Trash } from '@primeicons/angular/trash';
import type { SchedulerEventModel, SchedulerResourceModel } from '@primeui/angular-scheduler';
import { Button } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';

export interface EventFormValue {
    title: string;
    start: Date;
    end: Date;
    resourceId: string;
    color: string;
}

const colorOptions = [
    { label: 'Blue', value: 'rgb(37 99 235)' },
    { label: 'Green', value: 'rgb(5 150 105)' },
    { label: 'Purple', value: 'rgb(147 51 234)' },
    { label: 'Orange', value: 'rgb(234 88 12)' }
];

@Component({
    selector: 'app-event-editor-dialog',
    imports: [Button, DatePicker, Dialog, FormsModule, InputText, Select, Trash],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <p-dialog [(visible)]="visible" [modal]="true" [header]="isEditing() ? 'Edit event' : 'Add event'" [style]="{ width: 'min(36rem, calc(100vw - 2rem))' }">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div class="sm:col-span-2">
                    <label for="event-title" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Title</label>
                    <input pInputText id="event-title" class="w-full" [invalid]="submitted() && !draft().title.trim()" [ngModel]="draft().title" (ngModelChange)="patch({ title: $event })" autofocus />
                    @if (submitted() && !draft().title.trim()) {
                        <small class="mt-1 block text-red-600 dark:text-red-400">Title is required.</small>
                    }
                </div>

                <div>
                    <label for="event-start" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Start</label>
                    <p-datepicker inputId="event-start" [showTime]="true" hourFormat="12" [fluid]="true" [ngModel]="draft().start" (ngModelChange)="patch({ start: $event })" />
                </div>
                <div>
                    <label for="event-end" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">End</label>
                    <p-datepicker inputId="event-end" [showTime]="true" hourFormat="12" [fluid]="true" [ngModel]="draft().end" (ngModelChange)="patch({ end: $event })" />
                </div>

                <div>
                    <label for="event-resource" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Resource</label>
                    <p-select inputId="event-resource" class="w-full" [options]="resources()" optionLabel="title" optionValue="id" [ngModel]="draft().resourceId" (ngModelChange)="patch({ resourceId: $event })" />
                </div>
                <div>
                    <label for="event-color" class="mb-1.5 block text-sm font-medium text-[var(--app-text)]">Color</label>
                    <p-select inputId="event-color" class="w-full" [options]="colorOptions" optionLabel="label" optionValue="value" [ngModel]="draft().color" (ngModelChange)="patch({ color: $event })">
                        <ng-template #item let-option>
                            <span class="inline-flex items-center gap-2">
                                <span class="size-2.5 rounded-full" [style.backgroundColor]="option.value"></span>
                                {{ option.label }}
                            </span>
                        </ng-template>
                    </p-select>
                </div>

                @if (submitted() && !canSave()) {
                    <small class="sm:col-span-2 text-red-600 dark:text-red-400">Enter a title and keep the end time after the start time.</small>
                }
            </div>

            <ng-template #footer>
                <div class="flex w-full flex-wrap items-center justify-between gap-2">
                    @if (isEditing()) {
                        <p-button type="button" size="small" severity="danger" variant="text" label="Delete" (onClick)="deleteEvent()">
                            <svg data-p-icon="trash" size="12" aria-hidden="true"></svg>
                        </p-button>
                    }
                    <div class="ml-auto flex gap-2">
                        <p-button type="button" size="small" severity="secondary" variant="outlined" label="Cancel" (onClick)="visible.set(false)" />
                        <p-button type="button" size="small" [label]="isEditing() ? 'Save changes' : 'Add event'" (onClick)="saveEvent()" />
                    </div>
                </div>
            </ng-template>
        </p-dialog>
    `
})
export class EventEditorDialog {
    readonly visible = model.required<boolean>();
    readonly event = input.required<SchedulerEventModel | null>();
    readonly resources = input.required<SchedulerResourceModel[]>();
    readonly defaultStart = input.required<Date>();

    readonly save = output<EventFormValue>();
    readonly delete = output<SchedulerEventModel>();

    protected readonly colorOptions = colorOptions;
    protected readonly submitted = signal(false);
    protected readonly draft = signal<EventFormValue>({ title: '', start: new Date(), end: new Date(), resourceId: '', color: colorOptions[0].value });

    protected readonly isEditing = computed(() => this.event() !== null);
    protected readonly canSave = computed(() => {
        const value = this.draft();

        return value.title.trim().length > 0 && value.end.getTime() > value.start.getTime();
    });

    constructor() {
        effect(() => {
            if (this.visible()) {
                this.resetDraft();
            }
        });
    }

    protected patch(value: Partial<EventFormValue>): void {
        this.draft.update((current) => ({ ...current, ...value }));
    }

    protected saveEvent(): void {
        this.submitted.set(true);

        if (!this.canSave()) return;

        this.save.emit({ ...this.draft(), title: this.draft().title.trim() });
        this.visible.set(false);
    }

    protected deleteEvent(): void {
        const event = this.event();

        if (!event) return;

        this.delete.emit(event);
        this.visible.set(false);
    }

    private resetDraft(): void {
        this.submitted.set(false);

        const event = this.event();

        if (!event) {
            this.draft.set(this.emptyDraft());
            return;
        }

        const start = this.asDate(event.start, this.defaultStart());

        this.draft.set({
            title: event.title,
            start,
            end: this.asDate(event.end, new Date(start.getTime() + 60 * 60 * 1000)),
            resourceId: String(event.resourceId ?? this.resources()[0]?.id ?? ''),
            color: event.color ?? colorOptions[0].value
        });
    }

    private emptyDraft(): EventFormValue {
        const start = new Date(this.defaultStart());

        start.setHours(9, 0, 0, 0);

        return {
            title: '',
            start,
            end: new Date(start.getTime() + 60 * 60 * 1000),
            resourceId: String(this.resources()[0]?.id ?? ''),
            color: colorOptions[0].value
        };
    }

    private asDate(value: Date | string | undefined, fallback: Date): Date {
        return value ? new Date(value) : new Date(fallback);
    }
}
