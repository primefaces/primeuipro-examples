import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import { AlignCenter } from '@primeicons/angular/align-center';
import { AlignLeft } from '@primeicons/angular/align-left';
import { AlignRight } from '@primeicons/angular/align-right';

export interface AlignmentSubmenuCommands {
    align: (direction: 'left' | 'center' | 'right' | 'justify') => void;
}

const ITEM = 'flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700';
const ICON = 'size-3.5 text-slate-500 dark:text-zinc-400';

@Component({
    selector: 'alignment-submenu-ui',
    imports: [AlignCenter, AlignLeft, AlignRight],
    standalone: true,
    template: `
        <button type="button" role="menuitem" [class]="ITEM" (click)="commands().align('left')">
            <svg data-p-icon="align-left" [class]="ICON"></svg>
            <span>Left</span>
        </button>
        <button type="button" role="menuitem" [class]="ITEM" (click)="commands().align('center')">
            <svg data-p-icon="align-center" [class]="ICON"></svg>
            <span>Center</span>
        </button>
        <button type="button" role="menuitem" [class]="ITEM" (click)="commands().align('right')">
            <svg data-p-icon="align-right" [class]="ICON"></svg>
            <span>Right</span>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class AlignmentSubmenuUI {
    readonly commands = input.required<AlignmentSubmenuCommands>();
    readonly ITEM = ITEM;
    readonly ICON = ICON;
}
