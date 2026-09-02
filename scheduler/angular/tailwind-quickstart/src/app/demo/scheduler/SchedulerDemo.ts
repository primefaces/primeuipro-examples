import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Plus } from '@primeicons/angular/plus';
import { type EventDropPayload, type EventResizeStopPayload, type SchedulerEventModel, type SchedulerViewType } from '@primeui/angular-scheduler';
import { SchedulerModule } from '@primeui/angular-scheduler/module';
import { SchedulerUIModule } from '@/components/primeui/scheduler';
import { EventEditorDialog, type EventFormValue } from '@/demo/scheduler/EventEditorDialog';
import { demoDate, events, resources } from '@/demo/scheduler/data';

@Component({
    selector: 'app-scheduler-demo',
    imports: [EventEditorDialog, Plus, SchedulerModule, SchedulerUIModule],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    template: `
        <p-scheduler-root
            class="border-0 rounded-[inherit]"
            style="height: 100%"
            [view]="currentView()"
            (viewChange)="currentView.set($event)"
            [views]="views"
            [date]="date()"
            (dateChange)="date.set($event)"
            [events]="events()"
            [resources]="resources"
            [editable]="true"
            [eventStartEditable]="true"
            [eventDurationEditable]="true"
            [eventPopover]="true"
            [eventPopoverShowOnMobile]="true"
            resourceAreaWidth="min(220px, 38vw)"
            [resourcesInitiallyExpanded]="true"
            [rowAutoHeight]="true"
            slotMinTime="07:00"
            slotMaxTime="19:00"
            [slotDuration]="30"
            [timelineSlotWidth]="96"
            [timelineSlotDuration]="60"
            [firstDayOfWeek]="firstDayOfWeek"
            [nowIndicator]="false"
            [maxEventsVisible]="3"
            eventShell="none"
            ariaLabel="Team operations scheduler"
            (eventDrop)="updateEvent($event)"
            (eventResizeStop)="updateEvent($event)"
        >
            <p-scheduler-header>
                <p-scheduler-toolbar-ui>
                    <button
                        schedulerToolbarAction
                        type="button"
                        class="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 dark:text-surface-950"
                        (click)="openCreateDialog()"
                    >
                        <svg data-p-icon="plus" size="12" aria-hidden="true"></svg>
                        <span>Add event</span>
                    </button>
                </p-scheduler-toolbar-ui>
            </p-scheduler-header>

            <p-scheduler-content>
                <p-scheduler-month>
                    <p-scheduler-month-event *pSchedulerMonthEventDef><p-scheduler-month-event-ui /></p-scheduler-month-event>
                </p-scheduler-month>

                <p-scheduler-week>
                    <p-scheduler-time-grid-event *pSchedulerTimeGridEventDef><p-scheduler-time-grid-event-ui /></p-scheduler-time-grid-event>
                    <p-scheduler-all-day-event *pSchedulerAllDayEventDef><p-scheduler-all-day-event-ui /></p-scheduler-all-day-event>
                </p-scheduler-week>

                <p-scheduler-resource-timeline>
                    <p-scheduler-timeline-event *pSchedulerTimelineEventDef><p-scheduler-timeline-event-ui /></p-scheduler-timeline-event>
                    <p-scheduler-resource-header *pSchedulerResourceHeaderDef><p-scheduler-resource-header-ui /></p-scheduler-resource-header>
                    <p-scheduler-resource-area-header *pSchedulerResourceAreaHeaderDef><p-scheduler-resource-header-ui /></p-scheduler-resource-area-header>
                    <p-scheduler-resource-column-header *pSchedulerResourceColumnHeaderDef><p-scheduler-resource-column-header-ui /></p-scheduler-resource-column-header>
                    <p-scheduler-resource-row *pSchedulerResourceRowDef><p-scheduler-resource-row-ui /></p-scheduler-resource-row>
                    <p-scheduler-resource-group *pSchedulerResourceGroupDef><p-scheduler-resource-row-ui /></p-scheduler-resource-group>
                    <p-scheduler-resource-aggregate-badge *pSchedulerResourceAggregateBadgeDef><p-scheduler-resource-aggregate-badge-ui /></p-scheduler-resource-aggregate-badge>
                </p-scheduler-resource-timeline>
            </p-scheduler-content>

            <p-scheduler-popover><p-scheduler-event-popover-ui /></p-scheduler-popover>
        </p-scheduler-root>

        <app-event-editor-dialog
            [(visible)]="editorVisible"
            [event]="editingEvent()"
            [resources]="resources"
            [defaultStart]="date()"
            (save)="saveEvent($event)"
            (delete)="deleteEvent($event)"
        />
    `
})
export class SchedulerDemo {
    readonly resources = resources;
    readonly views: SchedulerViewType[] = ['month', 'week', 'resourceTimelineWeek'];
    readonly firstDayOfWeek = demoDate.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;

    readonly date = signal(new Date(demoDate));
    readonly currentView = signal<SchedulerViewType>('week');
    readonly events = signal<SchedulerEventModel[]>(events.map((event) => ({ ...event })));
    readonly editorVisible = signal(false);
    readonly editingEvent = signal<SchedulerEventModel | null>(null);

    private nextEventId = 1;

    openCreateDialog(): void {
        this.editingEvent.set(null);
        this.editorVisible.set(true);
    }

    saveEvent(value: EventFormValue): void {
        const existing = this.editingEvent();
        const savedEvent: SchedulerEventModel = {
            ...existing,
            id: existing?.id ?? `event-${this.nextEventId++}`,
            title: value.title,
            start: new Date(value.start),
            end: new Date(value.end),
            resourceId: value.resourceId,
            color: value.color
        };

        this.events.update((current) => (existing ? current.map((event) => (event.id === existing.id ? savedEvent : event)) : [...current, savedEvent]));
    }

    deleteEvent(event: SchedulerEventModel): void {
        this.events.update((current) => current.filter((item) => item.id !== event.id));

        if (this.editingEvent()?.id === event.id) {
            this.editingEvent.set(null);
        }
    }

    updateEvent(payload: EventDropPayload | EventResizeStopPayload): void {
        this.events.update((current) => current.map((item) => (item.id === payload.event.id ? { ...item, ...payload.event } : item)));
    }
}
