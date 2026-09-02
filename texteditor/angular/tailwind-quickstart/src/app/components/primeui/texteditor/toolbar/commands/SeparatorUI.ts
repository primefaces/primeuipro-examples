import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector: 'separator-ui',
    standalone: true,
    template: `<span role="separator" aria-orientation="vertical" class="w-px h-4 bg-slate-300 dark:bg-zinc-600 mx-1"></span>`,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class SeparatorUI {}
