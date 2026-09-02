import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, input, model, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Times } from '@primeicons/angular/times';
import { Trash } from '@primeicons/angular/trash';
import type { SchedulerEventModel, SchedulerResourceModel } from '@primeui/angular-scheduler';

export interface EventFormValue {
    title: string;
    start: Date;
    end: Date;
    resourceId: string;
    color: string;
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

const fieldClass =
    'h-10 w-full rounded-md border border-surface-300 bg-transparent px-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 dark:border-surface-700';

function toLocalInput(value: Date): string {
    const offset = value.getTimezoneOffset() * 60000;

    return new Date(value.getTime() - offset).toISOString().slice(0, 16);
}

@Component({
    selector: 'app-event-editor-dialog',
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
                <h2 class="m-0 text-base font-semibold">{{ isEditing() ? 'Edit event' : 'Add event' }}</h2>
                <button type="button" class="inline-flex size-8 items-center justify-center rounded-md hover:bg-surface-100 dark:hover:bg-surface-800" aria-label="Close" (click)="closeDialog()">
                    <svg data-p-icon="times" size="14" aria-hidden="true"></svg>
                </button>
            </div>
            <form (submit)="$event.preventDefault(); saveEvent()">
                <div class="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                    <div class="sm:col-span-2">
                        <label for="event-title" class="mb-1.5 block text-sm font-medium">Title</label>
                        <input id="event-title" [class]="fieldClass" [ngModel]="draft().title" (ngModelChange)="patch({ title: $event })" name="title" />
                        @if (submitted() && !draft().title.trim()) {
                            <small class="mt-1 block text-red-600">Title is required.</small>
                        }
                    </div>
                    <div>
                        <label for="event-start" class="mb-1.5 block text-sm font-medium">Start</label>
                        <input id="event-start" type="datetime-local" [class]="fieldClass" [ngModel]="draft().start" (ngModelChange)="patch({ start: $event })" name="start" />
                    </div>
                    <div>
                        <label for="event-end" class="mb-1.5 block text-sm font-medium">End</label>
                        <input id="event-end" type="datetime-local" [class]="fieldClass" [ngModel]="draft().end" (ngModelChange)="patch({ end: $event })" name="end" />
                    </div>
                    <div>
                        <label for="event-resource" class="mb-1.5 block text-sm font-medium">Resource</label>
                        <select id="event-resource" [class]="fieldClass" [ngModel]="draft().resourceId" (ngModelChange)="patch({ resourceId: $event })" name="resource">
                            @for (resource of resources(); track resource.id) {
                                <option [value]="resource.id">{{ resource.title }}</option>
                            }
                        </select>
                    </div>
                    <div>
                        <label for="event-color" class="mb-1.5 block text-sm font-medium">Color</label>
                        <select id="event-color" [class]="fieldClass" [ngModel]="draft().color" (ngModelChange)="patch({ color: $event })" name="color">
                            @for (color of colors; track color.value) {
                                <option [value]="color.value">{{ color.label }}</option>
                            }
                        </select>
                    </div>
                    @if (submitted() && !canSave()) {
                        <small class="sm:col-span-2 text-red-600">Enter a title and keep the end after the start.</small>
                    }
                </div>
                <div class="flex items-center gap-2 border-t border-surface-200 px-5 py-4 dark:border-surface-700">
                    @if (isEditing()) {
                        <button type="button" class="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10" (click)="deleteEvent()">
                            <svg data-p-icon="trash" size="12" aria-hidden="true"></svg>
                            Delete
                        </button>
                    }
                    <div class="ml-auto flex gap-2">
                        <button type="button" class="h-10 rounded-md border border-surface-300 px-4 text-sm font-semibold dark:border-surface-700" (click)="closeDialog()">Cancel</button>
                        <button type="submit" class="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-white dark:text-surface-950">{{ isEditing() ? 'Save changes' : 'Add event' }}</button>
                    </div>
                </div>
            </form>
        </dialog>
    `
})
export class EventEditorDialog {
    readonly visible = model.required<boolean>();
    readonly event = input.required<SchedulerEventModel | null>();
    readonly resources = input.required<SchedulerResourceModel[]>();
    readonly defaultStart = input.required<Date>();

    readonly save = output<EventFormValue>();
    readonly delete = output<SchedulerEventModel>();

    protected readonly colors = colors;
    protected readonly fieldClass = fieldClass;
    protected readonly submitted = signal(false);
    protected readonly draft = signal<EventDraft>({ title: '', start: '', end: '', resourceId: '', color: colors[0].value });

    protected readonly isEditing = computed(() => this.event() !== null);
    protected readonly canSave = computed(() => {
        const value = this.draft();

        return value.title.trim().length > 0 && new Date(value.end) > new Date(value.start);
    });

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

    protected patch(value: Partial<EventDraft>): void {
        this.draft.update((current) => ({ ...current, ...value }));
    }

    protected closeDialog(): void {
        this.visible.set(false);
    }

    protected saveEvent(): void {
        this.submitted.set(true);

        if (!this.canSave()) return;

        const value = this.draft();

        this.save.emit({
            title: value.title.trim(),
            start: new Date(value.start),
            end: new Date(value.end),
            resourceId: value.resourceId,
            color: value.color
        });
        this.closeDialog();
    }

    protected deleteEvent(): void {
        const event = this.event();

        if (!event) return;

        this.delete.emit(event);
        this.closeDialog();
    }

    private resetDraft(): void {
        this.submitted.set(false);

        const event = this.event();

        if (!event) {
            const start = new Date(this.defaultStart());

            start.setHours(9, 0, 0, 0);

            this.draft.set({
                title: '',
                start: toLocalInput(start),
                end: toLocalInput(new Date(start.getTime() + 60 * 60 * 1000)),
                resourceId: String(this.resources()[0]?.id ?? ''),
                color: colors[0].value
            });

            return;
        }

        const start = event.start ? new Date(event.start) : new Date(this.defaultStart());

        this.draft.set({
            title: event.title,
            start: toLocalInput(start),
            end: toLocalInput(event.end ? new Date(event.end) : new Date(start.getTime() + 60 * 60 * 1000)),
            resourceId: String(event.resourceId ?? this.resources()[0]?.id ?? ''),
            color: event.color ?? colors[0].value
        });
    }
}
