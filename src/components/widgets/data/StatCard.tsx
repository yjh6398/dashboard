import React from 'react';
import { Card } from 'antd';
import type { WidgetProps } from '../../../types';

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

export default StatCardWidget;
