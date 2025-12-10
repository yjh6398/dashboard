import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { WidgetProps } from '../../../types';

export const LineChartWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    const colors = config.colors || ['#10b981', '#91cc75', '#fac858', '#ee6666', '#73c0de'];
    const option = {
        title: { text: title, textStyle: { color: config.titleColor || '#fff' }, left: 'center', top: 10 },
        tooltip: { trigger: 'axis' },
        xAxis: {
            type: 'category',
            data: config.categories || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLabel: { color: '#fff' }
        },
        yAxis: {
            type: 'value',
            axisLabel: { color: '#fff' }
        },
        series: [{
            data: config.data || [150, 230, 224, 218, 135, 147, 260],
            type: 'line',
            smooth: true,
            itemStyle: { color: colors[0] },
            areaStyle: { opacity: 0.1, color: colors[0] }
        }],
        grid: { top: 60, bottom: 20, left: 20, right: 20, containLabel: true }
    };

    return (
        <div style={{ width: '100%', height: '100%', ...style }}>
            <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
        </div>
    );
};

export default LineChartWidget;
