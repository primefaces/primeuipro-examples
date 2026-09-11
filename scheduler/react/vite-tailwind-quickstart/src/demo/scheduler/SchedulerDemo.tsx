import { useRef, useState } from 'react';
import { Plus as PlusIcon } from '@primeicons/react/plus';
import { Scheduler, type SchedulerEvent, type SchedulerViewType } from '@primeui/react-scheduler';
import {
    SchedulerAllDayEventUI,
    SchedulerEventPopoverUI,
    SchedulerMonthEventUI,
    SchedulerResourceAggregateBadgeUI,
    SchedulerResourceColumnHeaderUI,
    SchedulerResourceHeaderUI,
    SchedulerResourceRowUI,
    SchedulerTimeGridEventUI,
    SchedulerTimelineEventUI,
    SchedulerToolbarUI
} from '@/components/primeui/scheduler';
import EventEditorDialog, { type EventFormValue } from '@/demo/scheduler/EventEditorDialog';
import { demoDate, events, resources } from '@/demo/scheduler/data';

const views: SchedulerViewType[] = ['month', 'week', 'resourceTimelineWeek'];
const firstDayOfWeek = demoDate.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;

export default function SchedulerDemo() {
    const [date, setDate] = useState(() => new Date(demoDate));
    const [currentView, setCurrentView] = useState<SchedulerViewType>('week');
    const [schedulerEvents, setSchedulerEvents] = useState<SchedulerEvent[]>(() => events.map((event) => ({ ...event })));
    const [editorVisible, setEditorVisible] = useState(false);
    const [editingEvent, setEditingEvent] = useState<SchedulerEvent | null>(null);
    const nextEventId = useRef(1);

    function openCreateDialog() {
        setEditingEvent(null);
        setEditorVisible(true);
    }

    function saveEvent(value: EventFormValue) {
        const existing = editingEvent;
        const savedEvent: SchedulerEvent = {
            ...existing,
            id: existing?.id ?? `event-${nextEventId.current++}`,
            title: value.title,
            start: new Date(value.start),
            end: new Date(value.end),
            resourceId: value.resourceId,
            color: value.color
        };

        setSchedulerEvents((current) => (existing ? current.map((event) => (event.id === existing.id ? savedEvent : event)) : [...current, savedEvent]));
    }

    function deleteEvent(event: SchedulerEvent) {
        setSchedulerEvents((current) => current.filter((item) => item.id !== event.id));
        setEditingEvent((current) => (current?.id === event.id ? null : current));
    }

    function updateEvent(event: SchedulerEvent) {
        setSchedulerEvents((current) => current.map((item) => (item.id === event.id ? { ...item, ...event } : item)));
    }

    return (
        <>
            <Scheduler.Root
                className="border-0 rounded-[inherit]"
                view={currentView}
                views={views}
                date={date}
                events={schedulerEvents}
                resources={resources}
                editable
                eventStartEditable
                eventDurationEditable
                eventPopover
                eventPopoverShowOnMobile
                resourceAreaWidth="min(220px, 38vw)"
                resourcesInitiallyExpanded
                rowAutoHeight
                slotMinTime="07:00"
                slotMaxTime="19:00"
                slotDuration={30}
                timelineSlotWidth={96}
                timelineSlotDuration={60}
                firstDayOfWeek={firstDayOfWeek}
                nowIndicator={false}
                maxEventsVisible={3}
                eventShell="none"
                height="100%"
                ariaLabel="Team operations scheduler"
                onViewChange={(view) => setCurrentView(view)}
                onDateChange={(value) => setDate(value)}
                onEventDrop={(payload) => updateEvent(payload.event)}
                onEventResizeStop={(payload) => updateEvent(payload.event)}
            >
                <Scheduler.Header>
                    <SchedulerToolbarUI
                        actions={
                            <button
                                type="button"
                                className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 dark:text-surface-950"
                                onClick={openCreateDialog}
                            >
                                <PlusIcon size={12} aria-hidden="true" />
                                <span>Add event</span>
                            </button>
                        }
                    />
                </Scheduler.Header>

                <Scheduler.Content>
                    <Scheduler.TimeGridEvent>
                        <SchedulerTimeGridEventUI />
                    </Scheduler.TimeGridEvent>
                    <Scheduler.AllDayEvent>
                        <SchedulerAllDayEventUI />
                    </Scheduler.AllDayEvent>
                    <Scheduler.MonthEvent>
                        <SchedulerMonthEventUI />
                    </Scheduler.MonthEvent>
                    <Scheduler.TimelineEvent>
                        <SchedulerTimelineEventUI />
                    </Scheduler.TimelineEvent>
                    <Scheduler.ResourceHeader>
                        <SchedulerResourceHeaderUI />
                    </Scheduler.ResourceHeader>
                    <Scheduler.ResourceAreaHeader>
                        <SchedulerResourceHeaderUI />
                    </Scheduler.ResourceAreaHeader>
                    <Scheduler.ResourceColumnHeader>
                        <SchedulerResourceColumnHeaderUI />
                    </Scheduler.ResourceColumnHeader>
                    <Scheduler.ResourceRow>
                        <SchedulerResourceRowUI />
                    </Scheduler.ResourceRow>
                    <Scheduler.ResourceGroup>
                        <SchedulerResourceRowUI />
                    </Scheduler.ResourceGroup>
                    <Scheduler.ResourceAggregateBadge>
                        <SchedulerResourceAggregateBadgeUI />
                    </Scheduler.ResourceAggregateBadge>
                </Scheduler.Content>

                <Scheduler.Popover>
                    <SchedulerEventPopoverUI />
                </Scheduler.Popover>
            </Scheduler.Root>

            <EventEditorDialog
                visible={editorVisible}
                onVisibleChange={setEditorVisible}
                event={editingEvent}
                resources={resources}
                defaultStart={date}
                onSave={saveEvent}
                onDelete={deleteEvent}
            />
        </>
    );
}
