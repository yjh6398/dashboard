import React from 'react';
import { Card as AntCard } from 'antd';
import type { WidgetProps } from '../../../types';

export const defaultCardProps = {
    title: 'Card Title',
    content: 'Card Content',
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 24,
    titleColor: '#ffffff',
    color: '#ffffff'
};

export const CardWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    return (
        <AntCard
            title={title}
            bordered={config.bordered !== false}
            style={{
                width: '100%',
                height: '100%',
                backgroundColor: config.backgroundColor || defaultCardProps.backgroundColor,
                borderColor: config.borderColor || defaultCardProps.borderColor,
                borderWidth: config.borderWidth || defaultCardProps.borderWidth,
                borderRadius: config.borderRadius || defaultCardProps.borderRadius,
                ...style
            }}
            headStyle={{
                color: config.titleColor || defaultCardProps.titleColor,
                borderBottomColor: config.borderColor || defaultCardProps.borderColor
            }}
            bodyStyle={{
                padding: config.padding || defaultCardProps.padding,
                color: config.color || defaultCardProps.color,
                height: title ? 'calc(100% - 57px)' : '100%',
                overflow: 'auto'
            }}
        >
            {config.content || defaultCardProps.content}
        </AntCard>
    );
};

export default CardWidget;
