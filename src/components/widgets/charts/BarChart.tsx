import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { WidgetProps } from '../../../types';

export const BarChartWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    const colors = config.colors || ['#3b82f6', '#91cc75', '#fac858', '#ee6666', '#73c0de'];
    const option = {
        title: { text: title, textStyle: { color: config.titleColor || '#fff' }, left: 'center', top: 10 },
        tooltip: {},
        xAxis: {
            data: config.categories || ['A', 'B', 'C', 'D', 'E', 'F'],
            axisLabel: { color: '#fff' }
        },
        yAxis: {
            axisLabel: { color: '#fff' }
        },
        series: [{
            name: 'Sales',
            type: 'bar',
            data: config.data || [5, 20, 36, 10, 10, 20],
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
