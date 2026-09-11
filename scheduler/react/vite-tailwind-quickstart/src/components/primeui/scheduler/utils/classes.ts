export function cx(...values: Array<string | false | null | undefined>): string {
    return values.filter(Boolean).join(' ');
}

export function mergeDefined<T extends object>(base: Partial<T>, overrides: Partial<T>): Partial<T> {
    const merged: Partial<T> = { ...base };

    for (const key of Object.keys(overrides) as Array<keyof T>) {
        const value = overrides[key];

        if (value !== undefined) {
            merged[key] = value;
        }
    }

    return merged;
}
