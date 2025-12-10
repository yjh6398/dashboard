import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';

interface WidgetProps {
    id: string;
    title?: string;
    config: any;
    style?: React.CSSProperties;
}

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

export const TextWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: config.color || '#fff',
            fontSize: config.fontSize || 24,
            fontWeight: 'bold',
            ...style
        }}>
            {config.text || title || 'Text Widget'}
        </div>
    );
};

export const StatCardWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    return (
        <Card
            variant="borderless"
            style={{
                width: '100%',
                height: '100%',
                background: 'transparent',
                ...style
            }}
            styles={{ body: { padding: 16, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
        >
            <div style={{ color: '#94a3b8', fontSize: 14 }}>{title}</div>
            <div style={{ color: '#fff', fontSize: 32, fontWeight: 'bold' }}>
                {config.value || '1,234'}
            </div>
            <div style={{ color: config.trend === 'up' ? '#10b981' : '#ef4444', fontSize: 12 }}>
                {config.trendValue || '+12%'} vs last month
            </div>
        </Card>
    );
};
