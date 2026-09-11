function finiteNonNegative(value: unknown): number | undefined {
    return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : undefined;
}

function minDefined(...values: Array<number | undefined>): number | undefined {
    const finiteValues = values.filter((value): value is number => value !== undefined);

    if (!finiteValues.length) return undefined;

    return Math.min(...finiteValues);
}

export function resolveTimelineEventContentLayout(input: { availableWidth?: number; contentMaxWidth?: number; contentNaturalWidth?: number; contentOffset?: number; year?: boolean }): { offset: number; maxOffset: number; maxWidth?: number } {
    if (input.year) {
        return { offset: 0, maxOffset: 0, maxWidth: undefined };
    }

    const availableWidth = finiteNonNegative(input.availableWidth);
    const safeAvailableWidth = availableWidth == null ? undefined : Math.max(0, availableWidth - 16);
    const contentLimit = minDefined(finiteNonNegative(input.contentMaxWidth), safeAvailableWidth);
    const measuredWidth = finiteNonNegative(input.contentNaturalWidth);
    const contentWidth = minDefined(measuredWidth && measuredWidth > 0 ? measuredWidth : contentLimit, contentLimit);
    const desiredOffset = Number.isFinite(input.contentOffset) ? input.contentOffset! : 0;
    const sign = desiredOffset < 0 ? -1 : 1;
    const maxOffset = availableWidth != null && contentWidth != null ? Math.max(0, availableWidth - contentWidth - 16) : Math.abs(desiredOffset);
    const offset = sign * Math.min(Math.abs(desiredOffset), maxOffset);

    return { offset, maxOffset, maxWidth: contentLimit };
}
