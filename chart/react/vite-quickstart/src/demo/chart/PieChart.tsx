import { ChartCaption, ChartHover, ChartLegend, ChartPie, ChartSvg, ChartTitle, ChartTooltip } from '@primeui/react-chart';
import { revenueByProduct } from '@/demo/chart/data';

export default function PieChart() {
    return (
        <ChartSvg height={360}>
            <ChartTitle text="Revenue by product line" />
            <ChartCaption text="Share of total revenue" />
            <ChartPie data={revenueByProduct} categoryField="product" valueField="revenue" />
            <ChartLegend />
            <ChartHover />
            <ChartTooltip />
        </ChartSvg>
    );
}
