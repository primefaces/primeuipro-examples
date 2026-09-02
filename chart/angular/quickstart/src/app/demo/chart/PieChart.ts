import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChartModule } from '@primeui/angular-chart';
import { revenueByProduct } from '@/demo/chart/data';

@Component({
    selector: 'app-pie-chart',
    imports: [ChartModule],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    template: `
        <p-chart-svg [height]="360">
            <p-chart-title text="Revenue by product line" />
            <p-chart-caption text="Share of total revenue" />
            <p-chart-pie [data]="revenueByProduct" categoryField="product" valueField="revenue" />
            <p-chart-legend />
            <p-chart-hover />
            <p-chart-tooltip />
        </p-chart-svg>
    `
})
export class PieChart {
    readonly revenueByProduct = revenueByProduct;
}
