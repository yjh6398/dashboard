import React from 'react';
import { Card as AntCard } from 'antd';
import type { WidgetProps } from '../../../types';

export const CardWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    return (
        <AntCard
            title={title}
            bordered={config.bordered !== false}
            style={{
                width: '100%',
                height: '100%',
                backgroundColor: config.backgroundColor || 'transparent',
                borderColor: config.borderColor,
                ...style
            }}
            headStyle={{
                color: config.titleColor || '#fff',
                borderBottomColor: config.borderColor || '#303030'
            }}
            bodyStyle={{
                padding: config.padding || 24,
                color: config.color || '#fff',
                height: title ? 'calc(100% - 57px)' : '100%',
                overflow: 'auto'
            }}
        >
            {config.content || 'Card Content'}
        </AntCard>
    );
};

export default CardWidget;
