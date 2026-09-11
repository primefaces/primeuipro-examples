'use client';

import { useSchedulerEventContext, type SchedulerEventContextSurface, type SchedulerEventContextValue } from '@primeui/react-scheduler';
import { mergeDefined } from '../utils/classes';
import type { EventUiProps } from './eventUiUtils';

export function useEventUi(props: EventUiProps, surface?: SchedulerEventContextSurface): Partial<SchedulerEventContextValue> {
    const context = useSchedulerEventContext({ optional: true });
    const contextProps = !surface || context?.surface === surface ? (context ?? {}) : {};

    return mergeDefined<SchedulerEventContextValue>(contextProps, props);
}
