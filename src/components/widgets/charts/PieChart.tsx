import React from 'react';
import ReactECharts from 'echarts-for-react';

export const defaultPieChartProps = {
    title: 'Pie Chart',
    data: [
        { name: 'Category A', value: 335 },
        { name: 'Category B', value: 310 },
        { name: 'Category C', value: 234 },
        { name: 'Category D', value: 135 },
        { name: 'Category E', value: 148 }
    ],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    titleColor: '#ffffff',
    showLegend: true,
    legendPosition: 'bottom'
};

interface PieChartProps {
    id: string;
    title?: string;
    config: {
        data?: Array<{ name: string; value: number }>;
        colors?: string[];
        titleColor?: string;
        showLegend?: boolean;
        legendPosition?: 'top' | 'bottom' | 'left' | 'right';
        radius?: string | [string, string]; // e.g., '50%' or ['40%', '70%'] for donut
        center?: [string, string]; // e.g., ['50%', '50%']
        showLabel?: boolean;
        labelPosition?: 'inside' | 'outside';
        [key: string]: any;
    };
    style?: React.CSSProperties;
}

export const PieChart: React.FC<PieChartProps> = ({ title, config, style }) => {
    const colors = config.colors || [
        '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de',
        '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc'
    ];

    const data = config.data || defaultPieChartProps.data;

    const option = {
        title: {
            text: title,
            textStyle: { color: config.titleColor || '#fff' },
            left: 'center',
            top: 10
        },
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: config.showLegend !== false ? {
            orient: config.legendPosition === 'left' || config.legendPosition === 'right' ? 'vertical' : 'horizontal',
            [config.legendPosition || 'bottom']: 10,
            textStyle: { color: '#fff' },
            data: data.map(item => item.name)
        } : undefined,
        color: colors,
        series: [
            {
                name: title || 'Data',
                type: 'pie',
                radius: config.radius || '60%',
                center: config.center || ['50%', '50%'],
                data: data,
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                label: {
                    show: config.showLabel !== false,
                    position: config.labelPosition || 'outside',
                    color: '#fff',
                    formatter: '{b}: {d}%'
                },
                labelLine: {
                    show: config.showLabel !== false && config.labelPosition !== 'inside',
                    lineStyle: { color: '#fff' }
                }
            }
        ],
        grid: { top: 60, bottom: 20, left: 20, right: 20, containLabel: true }
    };

    return (
        <div style={{ width: '100%', height: '100%', ...style }}>
            <ReactECharts
                option={option}
                style={{ height: '100%', width: '100%' }}
                opts={{ renderer: 'svg' }}
            />
        </div>
    );
};

export default PieChart;
