import React, { useState, useRef, useEffect } from 'react';
import { Table as AntTable, Typography } from 'antd';
import type { WidgetProps } from '../../../types';

const { Title } = Typography;

export const defaultTableProps = {
    title: 'Data Table',
    columns: [
        { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
        { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
        { title: 'Address', dataIndex: 'address', key: 'address', width: 200 },
        { title: 'Status', dataIndex: 'status', key: 'status', width: 100 }
    ],
    data: [
        { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park', status: 'Active' },
        { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park', status: 'Inactive' },
        { key: '3', name: 'Joe Black', age: 32, address: 'Sidney No. 1 Lake Park', status: 'Active' },
        { key: '4', name: 'Jim Red', age: 28, address: 'London No. 2 Lake Park', status: 'Pending' },
        { key: '5', name: 'Jake White', age: 35, address: 'Paris No. 1 Lake Park', status: 'Active' }
    ],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    titleColor: '#ffffff',
    showHeader: true,
    striped: false,
    bordered: false,
    size: 'middle' as const, // small | middle | large
    pagination: {
        pageSize: 5,
        showSizeChanger: false,
        showQuickJumper: false,
        showTotal: false,
        simple: false,
        position: ['bottomCenter'],
        size: 'small'
    },
    scroll: { x: 'max-content', y: 'calc(100% - 80px)' }
};

export const TableWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    const tableConfig = {
        ...defaultTableProps,
        ...config,
        columns: config.columns || defaultTableProps.columns,
        data: config.data || defaultTableProps.data,
        pagination: config.pagination !== false ? { ...defaultTableProps.pagination, ...config.pagination } : false,
        scroll: config.scroll || defaultTableProps.scroll
    };

    return (
        <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: style?.backgroundColor || config.backgroundColor || defaultTableProps.backgroundColor,
            border: style?.border || `${config.borderWidth || defaultTableProps.borderWidth}px solid ${config.borderColor || defaultTableProps.borderColor}`,
            borderRadius: style?.borderRadius || `${config.borderRadius || defaultTableProps.borderRadius}px`,
            padding: style?.padding || config.padding || defaultTableProps.padding,
            flexDirection: 'column',
            overflow: 'auto',
            ...style // Apply any additional styles
        }}>
            {title && (
                <Title 
                    level={4} 
                    style={{ 
                        color: config.titleColor || defaultTableProps.titleColor,
                        margin: '0 0 12px 0',
                        textAlign: 'center',
                        flexShrink: 0
                    }}
                >
                    {title}
                </Title>
            )}
            <div style={{ flex: 1, overflow: 'hidden' }}>
                <AntTable
                    columns={tableConfig.columns}
                    dataSource={tableConfig.data}
                    bordered={tableConfig.bordered}
                    size={tableConfig.size}
                    pagination={tableConfig.pagination}
                    scroll={tableConfig.scroll}
                    style={{
                        height: '100%',
                        backgroundColor: 'transparent'
                    }}
                    className="dark-table"
                    rowClassName={(record, index) => 
                        tableConfig.striped && index % 2 === 1 ? 'table-row-striped' : ''
                    }
                />
            </div>
            <style jsx>{`
                :global(.dark-table .ant-table) {
                    background-color: transparent !important;
                    color: #fff !important;
                }
                :global(.dark-table .ant-table-thead > tr > th) {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    color: #fff !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2) !important;
                }
                :global(.dark-table .ant-table-tbody > tr > td) {
                    background-color: transparent !important;
                    color: #fff !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
                }
                :global(.dark-table .ant-table-tbody > tr:hover > td) {
                    background-color: rgba(0, 216, 255, 0.1) !important;
                }
                :global(.table-row-striped) {
                    background-color: rgba(255, 255, 255, 0.05) !important;
                }
                :global(.dark-table .ant-pagination) {
                    color: #fff !important;
                    text-align: center !important;
                    margin: 8px 0 !important;
                }
                :global(.dark-table .ant-pagination-item) {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    border-color: rgba(255, 255, 255, 0.2) !important;
                    color: #fff !important;
                }
                :global(.dark-table .ant-pagination-item a) {
                    color: #fff !important;
                }
                :global(.dark-table .ant-pagination-item-active) {
                    background-color: #1890ff !important;
                    border-color: #1890ff !important;
                }
                :global(.dark-table .ant-pagination-item-active a) {
                    color: #fff !important;
                }
                :global(.dark-table .ant-pagination-prev, .dark-table .ant-pagination-next) {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    border-color: rgba(255, 255, 255, 0.2) !important;
                }
                :global(.dark-table .ant-pagination-prev .anticon, .dark-table .ant-pagination-next .anticon) {
                    color: #fff !important;
                }
                :global(.dark-table .ant-select-selector) {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    border-color: rgba(255, 255, 255, 0.2) !important;
                    color: #fff !important;
                }
                :global(.dark-table .ant-select-arrow) {
                    color: #fff !important;
                }
            `}</style>
        </div>
    );
};

export default TableWidget;
