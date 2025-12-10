import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { WidgetProps } from '../../../types';

export const defaultBarChartProps = {
    title: 'BarChart Title',
    data: [12, 19, 3, 5, 2, 3],
    categories: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    titleColor: '#ffffff'
};

export const BarChartWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    const colors = config.colors || ['#3b82f6', '#91cc75', '#fac858', '#ee6666', '#73c0de'];
    const option = {
        title: { text: title, textStyle: { color: config.titleColor || defaultBarChartProps.titleColor }, left: 'center', top: 10 },
        tooltip: {},
        xAxis: {
            data: config.categories || defaultBarChartProps.categories,
            axisLabel: { color: '#fff' }
        },
        yAxis: {
            axisLabel: { color: '#fff' }
        },
        series: [{
            name: 'Sales',
            type: 'bar',
            data: config.data || defaultBarChartProps.data,
            itemStyle: { color: colors[0] }
        }],
        grid: { top: 60, bottom: 20, left: 20, right: 20, containLabel: true }
    };

    return (
        <div style={{ width: '100%', height: '100%', ...style }} className="flex flex-col">
            <ReactECharts option={option} style={{ height: '100%', width: '100%' }} opts={{ renderer: 'svg' }} />
        </div>
    );
};

export default BarChartWidget;
