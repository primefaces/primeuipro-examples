import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import { AlignCenter } from '@primeicons/angular/align-center';
import { AlignLeft } from '@primeicons/angular/align-left';
import { AlignRight } from '@primeicons/angular/align-right';

export interface AlignmentSubmenuCommands {
    align(direction: 'left' | 'center' | 'right' | 'justify'): void;
}

@Component({
    selector: 'alignment-submenu-ui',
    imports: [AlignCenter, AlignLeft, AlignRight],
    standalone: true,
    template: `
        <button role="menuitem" type="button" class="text-editor-menu-item" (click)="commands()!.align('left')">
            <svg data-p-icon="align-left" class="text-editor-menu-item-icon"></svg>
            <span>Left</span>
        </button>
        <button role="menuitem" type="button" class="text-editor-menu-item" (click)="commands()!.align('center')">
            <svg data-p-icon="align-center" class="text-editor-menu-item-icon"></svg>
            <span>Center</span>
        </button>
        <button role="menuitem" type="button" class="text-editor-menu-item" (click)="commands()!.align('right')">
            <svg data-p-icon="align-right" class="text-editor-menu-item-icon"></svg>
            <span>Right</span>
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class AlignmentSubmenuUI {
    readonly commands = input.required<AlignmentSubmenuCommands>();
}
