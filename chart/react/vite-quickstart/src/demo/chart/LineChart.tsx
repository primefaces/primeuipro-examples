import { ChartCaption, ChartHover, ChartLegend, ChartLine, ChartSvg, ChartTitle, ChartTooltip, ChartXAxis, ChartYAxis } from '@primeui/react-chart';
import { monthlyRevenue } from '@/demo/chart/data';

export default function LineChart() {
    return (
        <ChartSvg height={360}>
            <ChartTitle text="Revenue trend" />
            <ChartCaption text="Monthly revenue over the fiscal year" />
            <ChartLine data={monthlyRevenue} categoryXField="month" valueYField="revenue" name="Revenue" />
            <ChartXAxis />
            <ChartYAxis />
            <ChartLegend />
            <ChartHover />
            <ChartTooltip />
        </ChartSvg>
    );
}
