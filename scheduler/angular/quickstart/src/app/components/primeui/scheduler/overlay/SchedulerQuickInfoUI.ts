import { ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { MapMarker } from '@primeicons/angular/map-marker';
import { Pencil } from '@primeicons/angular/pencil';
import { Times } from '@primeicons/angular/times';
import { Trash } from '@primeicons/angular/trash';
import { SCHEDULER_QUICK_INFO_CONTEXT, type SchedulerEventModel } from '@primeui/angular-scheduler';
import { ButtonDirective } from 'primeng/button';
import { inputFallback } from '../internal/input-fallback';

@Component({
    selector: 'p-scheduler-quick-info-ui',
    imports: [ButtonDirective, MapMarker, Pencil, Times, Trash],
    standalone: true,
    template: `
        <header class="scheduler-overlay-ui-header">
            <span class="scheduler-overlay-ui-marker" aria-hidden="true"></span>
            <div class="scheduler-overlay-ui-heading">
                <span class="scheduler-overlay-ui-title">{{ computedEvent()?.title }}</span>
                @if (computedFormattedTime()) {
                    <span class="scheduler-overlay-ui-kicker">{{ computedFormattedTime() }}</span>
                }
                @if (computedFormattedDate()) {
                    <span class="scheduler-overlay-ui-kicker">{{ computedFormattedDate() }}</span>
                }
            </div>
            @if (closeCallback()) {
                <button pButton type="button" class="scheduler-overlay-ui-icon-button" [text]="true" [rounded]="true" size="small" [iconOnly]="true" aria-label="Close" (click)="closeCallback()!()">
                    <svg data-p-icon="times" size="16" aria-hidden="true"></svg>
                </button>
            }
        </header>
        @if (description() || location()) {
            <div class="scheduler-overlay-ui-body">
                @if (description()) {
                    <p class="scheduler-overlay-ui-description">{{ description() }}</p>
                }
                @if (location()) {
                    <div class="scheduler-overlay-ui-row">
                        <svg data-p-icon="map-marker" size="12" aria-hidden="true"></svg><span>{{ location() }}</span>
                    </div>
                }
            </div>
        }
        @if (computedShowFooter()) {
            <footer class="scheduler-overlay-ui-footer">
                @if (!computedCanEdit() && !computedCanDelete()) {
                    <span class="scheduler-overlay-ui-muted">Actions unavailable</span>
                } @else {
                    <div class="scheduler-overlay-ui-actions">
                        @if (computedCanEdit()) {
                            <button pButton type="button" size="small" (click)="computedEdit()">
                                <svg data-p-icon="pencil" size="16" aria-hidden="true"></svg>
                                Edit
                            </button>
                        }
                        @if (computedCanDelete()) {
                            <button pButton type="button" size="small" severity="danger" [outlined]="true" (click)="remove()">
                                <svg data-p-icon="trash" size="16" aria-hidden="true"></svg>
                                Delete
                            </button>
                        }
                    </div>
                }
            </footer>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'scheduler-overlay-ui scheduler-overlay-ui-quick-info',
        'data-slot': 'scheduler-quick-info-ui',
        style: 'box-sizing: border-box; max-width: 100%;',
        '[style.--scheduler-overlay-ui-accent]': 'accent()'
    },
    exportAs: 'pSchedulerQuickInfoUI'
})
export class SchedulerQuickInfoUI {
    private readonly context = inject(SCHEDULER_QUICK_INFO_CONTEXT, { optional: true });
    readonly event = input<SchedulerEventModel | null | undefined>(undefined);
    readonly canEdit = input<boolean | undefined>(undefined);
    readonly canDelete = input<boolean | undefined>(undefined);
    readonly showFooter = input<boolean | undefined>(undefined);
    readonly formattedTime = input<string | undefined>(undefined);
    readonly formattedDate = input<string | undefined>(undefined);
    readonly close = input<(() => void) | undefined>(undefined);
    readonly edit = input<(() => void) | undefined>(undefined);
    readonly delete = input<(() => void) | undefined>(undefined);
    readonly computedEvent = computed(() => inputFallback(this.event(), this.context?.().event ?? null));
    readonly computedCanEdit = computed(() => inputFallback(this.canEdit(), this.context?.().canEdit ?? false));
    readonly computedCanDelete = computed(() => inputFallback(this.canDelete(), this.context?.().canDelete ?? false));
    readonly computedShowFooter = computed(() => inputFallback(this.showFooter(), this.context?.().showFooter ?? false));
    readonly computedFormattedTime = computed(() => inputFallback(this.formattedTime(), this.context?.().formattedTime ?? ''));
    readonly computedFormattedDate = computed(() => inputFallback(this.formattedDate(), this.context?.().formattedDate ?? ''));
    readonly closeCallback = computed(() => inputFallback(this.close(), this.context?.().close));
    readonly accent = computed(() => this.computedEvent()?.color ?? this.computedEvent()?.borderColor ?? 'var(--p-primary-color)');
    readonly description = computed(() => String(this.computedEvent()?.metadata?.['description'] ?? ''));
    readonly location = computed(() => String(this.computedEvent()?.metadata?.['location'] ?? ''));

    computedEdit(): void {
        (this.edit() ?? this.context?.().openEditor ?? this.context?.().edit)?.();
    }

    remove(): void {
        (this.delete() ?? this.context?.().deleteEvent ?? this.context?.().delete)?.();
    }
}
