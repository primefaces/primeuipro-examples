import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChartModule } from '@primeui/angular-chart';
import { monthlyRevenue } from '@/demo/chart/data';

@Component({
    selector: 'app-bar-chart',
    imports: [ChartModule],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    template: `
        <p-chart-svg [height]="360">
            <p-chart-title text="Monthly revenue" />
            <p-chart-caption text="Revenue by month, current fiscal year" />
            <p-chart-bar [data]="monthlyRevenue" categoryXField="month" valueYField="revenue" name="Revenue" />
            <p-chart-x-axis />
            <p-chart-y-axis />
            <p-chart-legend />
            <p-chart-hover />
            <p-chart-tooltip />
        </p-chart-svg>
    `
})
export class BarChart {
    readonly monthlyRevenue = monthlyRevenue;
}
