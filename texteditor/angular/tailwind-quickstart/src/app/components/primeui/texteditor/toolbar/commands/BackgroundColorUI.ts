import { ChangeDetectionStrategy, Component, computed, ElementRef, ViewChild, ViewEncapsulation, inject } from '@angular/core';
import { Pencil } from '@primeicons/angular/pencil';
import { TEXT_EDITOR_CONTEXT } from '@primeui/angular-texteditor';

const colors = [
    { label: 'Default', value: '', displayColor: '' },
    { label: 'Light Gray', value: 'rgba(140, 140, 140, 0.2)', displayColor: 'rgb(140, 140, 140)' },
    { label: 'Red', value: 'rgba(235, 87, 87, 0.25)', displayColor: 'rgb(235, 87, 87)' },
    { label: 'Orange', value: 'rgba(242, 153, 74, 0.25)', displayColor: 'rgb(242, 153, 74)' },
    { label: 'Yellow', value: 'rgba(242, 201, 76, 0.25)', displayColor: 'rgb(242, 201, 76)' },
    { label: 'Green', value: 'rgba(39, 174, 96, 0.25)', displayColor: 'rgb(39, 174, 96)' },
    { label: 'Teal', value: 'rgba(56, 178, 172, 0.25)', displayColor: 'rgb(56, 178, 172)' },
    { label: 'Blue', value: 'rgba(47, 128, 237, 0.25)', displayColor: 'rgb(47, 128, 237)' },
    { label: 'Indigo', value: 'rgba(86, 103, 210, 0.25)', displayColor: 'rgb(86, 103, 210)' },
    { label: 'Purple', value: 'rgba(155, 81, 224, 0.25)', displayColor: 'rgb(155, 81, 224)' },
    { label: 'Pink', value: 'rgba(213, 63, 140, 0.25)', displayColor: 'rgb(213, 63, 140)' },
    { label: 'Cyan', value: 'rgba(0, 181, 216, 0.25)', displayColor: 'rgb(0, 181, 216)' }
];

let uid = 0;

@Component({
    selector: 'background-color-ui',
    imports: [Pencil],
    standalone: true,
    template: `
        <button
            type="button"
            class="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer"
            title="Background Color"
            aria-label="Background color"
            [attr.popovertarget]="popoverId"
            [style.anchor-name]="anchorName"
        >
            <svg data-p-icon="pencil" class="size-3.5" [style.color]="iconColor() || null"></svg>
        </button>

        <div
            #popover
            [id]="popoverId"
            [attr.popover]="'auto'"
            [style.position-anchor]="anchorName"
            style="top: anchor(bottom); left: anchor(left); position-area: block-end span-inline-end; margin-top: 0.25rem"
            class="bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg shadow-lg p-3 m-0"
        >
            <div class="grid grid-cols-6 gap-1">
                @for (color of colors; track color.label) {
                    <button
                        type="button"
                        class="inline-flex items-center justify-center size-6 rounded border-0 cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-700"
                        [title]="color.label"
                        [attr.aria-label]="color.label"
                        [attr.aria-pressed]="ctx.state().backgroundColor === color.value"
                        (click)="apply(color.value)"
                    >
                        <span class="size-4 rounded-full" [style.background-color]="color.displayColor || 'var(--p-text-editor-background)'"></span>
                    </button>
                }
            </div>
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class BackgroundColorUI {
    readonly ctx = inject(TEXT_EDITOR_CONTEXT);
    readonly colors = colors;
    readonly popoverId = `te-tw-bg-color-popover-${++uid}`;
    readonly anchorName = `--te-tw-bg-color-anchor-${uid}`;
    readonly iconColor = computed(() => colors.find((c) => c.value === this.ctx.state().backgroundColor)?.displayColor || '');

    @ViewChild('popover') popoverRef?: ElementRef<HTMLDivElement>;

    apply(color: string): void {
        this.ctx.commands().backgroundColor(color);
        this.popoverRef?.nativeElement.hidePopover?.();
    }
}
