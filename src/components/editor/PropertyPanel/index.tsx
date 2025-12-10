import React, { useState, useMemo, useCallback } from 'react';
import { GripHorizontal, Trash2, X, Palette, BarChart2, Database, Code } from 'lucide-react';
import { message } from 'antd';
import StyleTab from './StyleTab';
import ChartTab from './ChartTab';

interface PropertyPanelProps {
    componentId: string;
    projectId: string;
    components: any[];
    updateComponent: any;
    removeComponent: any;
    updateComponentLayout: any;
    onClose: () => void;
}

export const PropertyPanel: React.FC<PropertyPanelProps> = ({
    componentId,
    projectId,
    components,
    updateComponent,
    removeComponent,
    updateComponentLayout,
    onClose
}) => {
    const component = components.find(c => c.id === componentId);
    const [activeTab, setActiveTab] = useState('style');

    const handleLayoutChange = useCallback((key: string, value: number) => {
        if (!component) return;
        const newLayout = { ...component.layout, [key]: value, i: component.id };
        updateComponentLayout(projectId, [newLayout]);
    }, [component, projectId, updateComponentLayout]);

    const handleDelete = useCallback(() => {
        if (window.confirm('Are you sure you want to delete this component?')) {
            removeComponent(projectId, componentId);
            onClose();
            message.success('Component deleted');
        }
    }, [projectId, componentId, removeComponent, onClose]);

    const palettes = useMemo(() => [
        { name: 'default', colors: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de'] },
        { name: 'tech', colors: ['#00f2ff', '#00c3ff', '#0084ff', '#0048ff', '#2e00ff'] },
        { name: 'warm', colors: ['#ff7f50', '#87cefa', '#da70d6', '#32cd32', '#6495ed'] },
        { name: 'cool', colors: ['#e01f54', '#001852', '#f5e8c8', '#b8d2c7', '#c6b38e'] },
        { name: 'business', colors: ['#303030', '#505050', '#707070', '#909090', '#b0b0b0'] },
    ], []);

    if (!component) {
        return (
            <div className="p-4 text-center text-slate-400">
                Component not found
            </div>
        );
    }

    const componentTypeLabel: Record<string, string> = {
        'BarChart': '柱状图',
        'LineChart': '折线图',
        'PieChart': '饼图',
        'Text': '文本',
        'Container': '容器'
    };
    const typeLabel = componentTypeLabel[component.type] || '组件';

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="panel-header">
                <div className="flex items-center gap-2">
                    <GripHorizontal size={16} className="text-slate-400" />
                    <div>
                        <div className="panel-title">{typeLabel}</div>
                        <div className="panel-subtitle">类型: {component.type.toLowerCase()}</div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        className="header-btn delete"
                        onClick={handleDelete}
                        title="Delete Component (Del)"
                        aria-label="Delete component"
                    >
                        <Trash2 size={16} />
                    </button>
                    <button
                        className="header-btn"
                        onClick={onClose}
                        title="Close Panel (Esc)"
                        aria-label="Close panel"
                    >
                        <X size={16} />
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="panel-tabs" role="tablist">
                <button
                    role="tab"
                    aria-selected={activeTab === 'style'}
                    className={`panel-tab ${activeTab === 'style' ? 'active' : ''}`}
                    onClick={() => setActiveTab('style')}
                >
                    <Palette size={16} className="tab-icon" />
                    <span className="tab-label">样式</span>
                </button>
                <button
                    role="tab"
                    aria-selected={activeTab === 'chart'}
                    className={`panel-tab ${activeTab === 'chart' ? 'active' : ''}`}
                    onClick={() => setActiveTab('chart')}
                >
                    <BarChart2 size={16} className="tab-icon" />
                    <span className="tab-label">图表</span>
                </button>
                <button
                    role="tab"
                    aria-selected={activeTab === 'data'}
                    className={`panel-tab ${activeTab === 'data' ? 'active' : ''}`}
                    onClick={() => setActiveTab('data')}
                >
                    <Database size={16} className="tab-icon" />
                    <span className="tab-label">数据</span>
                </button>
                <button
                    role="tab"
                    aria-selected={activeTab === 'code'}
                    className={`panel-tab ${activeTab === 'code' ? 'active' : ''}`}
                    onClick={() => setActiveTab('code')}
                >
                    <Code size={16} className="tab-icon" />
                    <span className="tab-label">代码</span>
                </button>
            </div>

            {/* Content */}
            <div className="panel-content" role="tabpanel">
                <div className="panel-scroll-area">
                    {activeTab === 'style' && (
                        <StyleTab
                            component={component}
                            projectId={projectId}
                            updateComponent={updateComponent}
                            palettes={palettes}
                        />
                    )}

                    {activeTab === 'chart' && (
                        <ChartTab
                            component={component}
                            projectId={projectId}
                            updateComponent={updateComponent}
                            handleLayoutChange={handleLayoutChange}
                        />
                    )}

                    {activeTab === 'data' && (
                        <div className="p-4 text-center text-slate-400">
                            <Database size={32} className="mx-auto mb-2 opacity-50" />
                            <p>数据绑定功能开发中...</p>
                        </div>
                    )}

                    {activeTab === 'code' && (
                        <div className="p-4 text-center text-slate-400">
                            <Code size={32} className="mx-auto mb-2 opacity-50" />
                            <p>自定义代码功能开发中...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PropertyPanel;
