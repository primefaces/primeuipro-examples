import { ChartBar, ChartCaption, ChartHover, ChartLegend, ChartSvg, ChartTitle, ChartTooltip, ChartXAxis, ChartYAxis } from '@primeui/react-chart';
import { monthlyRevenue } from '@/demo/chart/data';

export default function BarChart() {
    return (
        <ChartSvg height={360}>
            <ChartTitle text="Monthly revenue" />
            <ChartCaption text="Revenue by month, current fiscal year" />
            <ChartBar data={monthlyRevenue} categoryXField="month" valueYField="revenue" name="Revenue" />
            <ChartXAxis />
            <ChartYAxis />
            <ChartLegend />
            <ChartHover />
            <ChartTooltip />
        </ChartSvg>
    );
}
