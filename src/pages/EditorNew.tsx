import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Spin, message } from 'antd';
import { Responsive, WidthProvider } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { v4 as uuidv4 } from 'uuid';
import classNames from 'classnames';
import Draggable from 'react-draggable';
import * as ContextMenu from '@radix-ui/react-context-menu';
import { X, GripHorizontal, BarChart2, Type, Box, Trash2, Palette, Database, Code, Save } from 'lucide-react';
import { BarChartWidget, LineChartWidget, TextWidget, StatCardWidget } from '../components/widgets';
import type { ComponentType } from '../types';
import './EditorNew.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

// Constants
const GRID_CONFIG = {
    BREAKPOINTS: { lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 },
    COLS: { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 },
    ROW_HEIGHT: 60,
    MARGIN: [20, 20] as [number, number],
};

const DEFAULT_COMPONENT_SIZES = {
    BarChart: { w: 6, h: 4 },
    LineChart: { w: 6, h: 4 },
    Text: { w: 4, h: 2 },
    Container: { w: 3, h: 3 },
};

const EditorNew: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {
        currentProject,
        setCurrentProject,
        addComponent,
        updateComponentLayout,
        selectedComponentId,
        selectComponent,
        updateComponent,
        removeComponent
    } = useStore();

    const [showPropertyPanel, setShowPropertyPanel] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const nodeRef = useRef<HTMLDivElement>(null);

    // Load project
    useEffect(() => {
        if (id) {
            try {
                setCurrentProject(id);
                setIsLoading(false);
            } catch (error) {
                console.error('Failed to load project:', error);
                message.error('Failed to load project');
                navigate('/');
            }
        } else {
            navigate('/');
        }
    }, [id, setCurrentProject, navigate]);

    // Show property panel when component is selected
    useEffect(() => {
        if (selectedComponentId) {
            setShowPropertyPanel(true);
        }
    }, [selectedComponentId]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Delete selected component
            if (e.key === 'Delete' && selectedComponentId && currentProject) {
                removeComponent(currentProject.id, selectedComponentId);
                selectComponent(null);
            }
            // Escape to deselect
            if (e.key === 'Escape') {
                selectComponent(null);
                setShowPropertyPanel(false);
            }
            // Ctrl/Cmd + S to save (prevent default browser save)
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                handleSave();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedComponentId, currentProject, removeComponent, selectComponent]);

    const handleSave = useCallback(() => {
        message.success('Project saved successfully');
    }, []);

    const handleAddComponent = useCallback((type: ComponentType) => {
        if (!currentProject) return;

        const size = DEFAULT_COMPONENT_SIZES[type as keyof typeof DEFAULT_COMPONENT_SIZES] || { w: 4, h: 4 };
        const newComponent = {
            id: uuidv4(),
            type,
            layout: { x: 0, y: 0, ...size, i: '' },
            props: {},
            title: `New ${type}`
        };
        newComponent.layout.i = newComponent.id;

        // Type-specific configurations
        switch (type) {
            case 'Text':
                newComponent.props = { text: 'Hello World', fontSize: 24, color: '#fff' };
                break;
            case 'BarChart':
            case 'LineChart':
                newComponent.props = {
                    title: `${type} Title`,
                    data: [12, 19, 3, 5, 2, 3],
                    categories: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16,
                    titleColor: '#ffffff'
                };
                break;
            case 'Container':
                newComponent.props = {
                    title: 'Total Revenue',
                    value: '$45,231',
                    trend: 'up',
                    trendValue: '+20.1%'
                };
                break;
        }

        addComponent(currentProject.id, newComponent);
        selectComponent(newComponent.id);
        message.success(`${type} added successfully`);
    }, [currentProject, addComponent, selectComponent]);

    const onLayoutChange = useCallback((layout: any[]) => {
        if (currentProject) {
            updateComponentLayout(currentProject.id, layout);
        }
    }, [currentProject, updateComponentLayout]);

    const renderComponent = useCallback((component: any) => {
        const commonProps = {
            id: component.id,
            title: component.title, // Use component.title directly
            config: component.props,
            style: {
                backgroundColor: component.props.backgroundColor,
                border: `${component.props.borderWidth || 0}px solid ${component.props.borderColor || 'transparent'}`,
                borderRadius: `${component.props.borderRadius || 0}px`,
                padding: `${component.props.padding || 0}px`,
            }
        };

        switch (component.type) {
            case 'BarChart':
                return <BarChartWidget {...commonProps} />;
            case 'LineChart':
                return <LineChartWidget {...commonProps} />;
            case 'Text':
                return <TextWidget {...commonProps} />;
            case 'Container':
                return <StatCardWidget {...commonProps} />;
            default:
                return (
                    <div className="text-white flex items-center justify-center h-full">
                        Unknown Component
                    </div>
                );
        }
    }, []);

    const gridLayout = useMemo(() => {
        return currentProject?.config.components.map(c => c.layout) || [];
    }, [currentProject?.config.components]);

    if (isLoading || !currentProject) {
        return (
            <div className="h-screen flex items-center justify-center bg-[#0f172a]">
                <Spin size="large" tip="Loading project..." />
            </div>
        );
    }

    const hasComponents = currentProject.config.components.length > 0;

    return (
        <div className="editor-layout">
            {/* Top Toolbar */}
            <div className="editor-toolbar">
                <div className="toolbar-left">
                    <h1 className="toolbar-title">{currentProject.name}</h1>
                    <span className="toolbar-subtitle">Dashboard Editor</span>
                </div>
                <div className="toolbar-right">
                    <button
                        className="toolbar-btn"
                        onClick={handleSave}
                        title="Save (Ctrl+S)"
                    >
                        <Save size={16} />
                        <span>Save</span>
                    </button>
                    <button
                        className="toolbar-btn"
                        onClick={() => navigate('/')}
                        title="Exit Editor"
                    >
                        <X size={16} />
                        <span>Exit</span>
                    </button>
                </div>
            </div>

            {/* Context Menu Area */}
            <ContextMenu.Root>
                <ContextMenu.Trigger className="canvas-area" onClick={() => selectComponent(null)}>
                    <div style={{ width: '100%', height: '100%', minHeight: 'calc(100vh - 60px)' }}>
                        {!hasComponents && (
                            <div className="empty-canvas">
                                <div className="empty-canvas-content">
                                    <BarChart2 size={48} className="empty-icon" />
                                    <h2 className="empty-title">Start Building Your Dashboard</h2>
                                    <p className="empty-description">
                                        Right-click anywhere to add your first component
                                    </p>
                                </div>
                            </div>
                        )}

                        <ResponsiveGridLayout
                            className="layout"
                            layouts={{ lg: gridLayout }}
                            breakpoints={GRID_CONFIG.BREAKPOINTS}
                            cols={GRID_CONFIG.COLS}
                            rowHeight={GRID_CONFIG.ROW_HEIGHT}
                            margin={GRID_CONFIG.MARGIN}
                            onLayoutChange={onLayoutChange}
                            draggableHandle=".drag-handle"
                            isDraggable={true}
                            isResizable={true}
                            compactType="vertical"
                            preventCollision={false}
                        >
                            {currentProject.config.components.map((component) => (
                                <div
                                    key={component.id}
                                    className={classNames("grid-item", {
                                        "selected": selectedComponentId === component.id
                                    })}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        selectComponent(component.id);
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`${component.type} component`}
                                >
                                    <div className="drag-handle" title="Drag to move" />
                                    <div className="component-content h-full w-full">
                                        {renderComponent(component)}
                                    </div>
                                </div>
                            ))}
                        </ResponsiveGridLayout>
                    </div>
                </ContextMenu.Trigger>

                <ContextMenu.Portal>
                    <ContextMenu.Content className="context-menu-content">
                        <ContextMenu.Label className="context-menu-label">
                            Add Component
                        </ContextMenu.Label>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('BarChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Bar Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('LineChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Line Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('Text')}
                        >
                            <Type size={14} className="mr-2" /> Text
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('Container')}
                        >
                            <Box size={14} className="mr-2" /> Stat Card
                        </ContextMenu.Item>

                        <ContextMenu.Separator className="context-menu-separator" />

                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => navigate('/')}
                        >
                            <X size={14} className="mr-2" /> Exit Editor
                        </ContextMenu.Item>
                    </ContextMenu.Content>
                </ContextMenu.Portal>
            </ContextMenu.Root>

            {/* Floating Property Panel */}
            {showPropertyPanel && selectedComponentId && (
                <Draggable
                    handle=".panel-header"
                    nodeRef={nodeRef}
                    bounds="parent"
                    defaultPosition={{ x: window.innerWidth - 340, y: 80 }}
                >
                    <div ref={nodeRef} className="floating-panel">
                        <PropertyForm
                            componentId={selectedComponentId}
                            projectId={currentProject.id}
                            components={currentProject.config.components}
                            updateComponent={updateComponent}
                            removeComponent={removeComponent}
                            updateComponentLayout={updateComponentLayout}
                            onClose={() => setShowPropertyPanel(false)}
                        />
                    </div>
                </Draggable>
            )}
        </div>
    );
};

// Property Form Component
interface PropertyFormProps {
    componentId: string;
    projectId: string;
    components: any[];
    updateComponent: any;
    removeComponent: any;
    updateComponentLayout: any;
    onClose: () => void;
}

const PropertyForm: React.FC<PropertyFormProps> = ({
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

                    {(activeTab === 'data' || activeTab === 'code') && (
                        <div className="text-center text-slate-500 py-8">
                            <p>功能开发中...</p>
                            <p className="text-xs mt-2">Coming soon</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Style Tab Component - Universal for all component types
const StyleTab: React.FC<any> = ({ component, projectId, updateComponent, palettes }) => (
    <>
        {/* Universal Style Properties */}
        <div className="form-group">
            <label className="form-label">背景颜色</label>
            <div className="color-picker-row">
                <div className="color-preview" style={{ background: component.props.backgroundColor || 'transparent' }}>
                    <input
                        type="color"
                        value={component.props.backgroundColor || '#000000'}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, backgroundColor: e.target.value }
                        })}
                        aria-label="Background color picker"
                    />
                </div>
                <input
                    type="text"
                    className="color-input-wrapper"
                    value={component.props.backgroundColor || ''}
                    onChange={(e) => updateComponent(projectId, component.id, {
                        props: { ...component.props, backgroundColor: e.target.value }
                    })}
                    placeholder="transparent"
                    aria-label="Background color value"
                />
            </div>
        </div>

        <div className="form-group">
            <label className="form-label">边框颜色</label>
            <div className="color-picker-row">
                <div className="color-preview" style={{ background: component.props.borderColor || 'transparent' }}>
                    <input
                        type="color"
                        value={component.props.borderColor || '#000000'}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, borderColor: e.target.value }
                        })}
                        aria-label="Border color picker"
                    />
                </div>
                <input
                    type="text"
                    className="color-input-wrapper"
                    value={component.props.borderColor || ''}
                    onChange={(e) => updateComponent(projectId, component.id, {
                        props: { ...component.props, borderColor: e.target.value }
                    })}
                    placeholder="transparent"
                    aria-label="Border color value"
                />
            </div>
        </div>

        <div className="form-row">
            <div className="form-col">
                <div className="form-group">
                    <label className="form-label">边框宽度</label>
                    <input
                        className="form-input"
                        type="number"
                        min="0"
                        max="20"
                        value={component.props.borderWidth || 0}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, borderWidth: parseInt(e.target.value) || 0 }
                        })}
                        aria-label="Border width"
                    />
                </div>
            </div>
            <div className="form-col">
                <div className="form-group">
                    <label className="form-label">圆角</label>
                    <input
                        className="form-input"
                        type="number"
                        min="0"
                        max="50"
                        value={component.props.borderRadius || 0}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, borderRadius: parseInt(e.target.value) || 0 }
                        })}
                        aria-label="Border radius"
                    />
                </div>
            </div>
        </div>

        <div className="form-group">
            <label className="form-label">内边距</label>
            <input
                className="form-input"
                type="number"
                min="0"
                max="100"
                value={component.props.padding || 0}
                onChange={(e) => updateComponent(projectId, component.id, {
                    props: { ...component.props, padding: parseInt(e.target.value) || 0 }
                })}
                aria-label="Padding"
            />
        </div>

        <div className="form-group">
            <label className="form-label">标题颜色</label>
            <div className="color-picker-row">
                <div className="color-preview" style={{ background: component.props.titleColor || '#ffffff' }}>
                    <input
                        type="color"
                        value={component.props.titleColor || '#ffffff'}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, titleColor: e.target.value }
                        })}
                        aria-label="Title color picker"
                    />
                </div>
                <input
                    type="text"
                    className="form-input"
                    value={component.props.titleColor || '#ffffff'}
                    onChange={(e) => updateComponent(projectId, component.id, {
                        props: { ...component.props, titleColor: e.target.value }
                    })}
                    aria-label="Title color value"
                />
            </div>
        </div>

        {/* Color Palette - Only for Chart Components */}
        {(component.type === 'BarChart' || component.type === 'LineChart') && (
            <div className="form-group">
                <label className="form-label">配色方案</label>
                {palettes.map((palette: any) => (
                    <div
                        key={palette.name}
                        className={`palette-option ${component.props.theme === palette.name ? 'active' : ''}`}
                        onClick={() => updateComponent(projectId, component.id, {
                            props: { ...component.props, theme: palette.name, colors: palette.colors }
                        })}
                        role="button"
                        tabIndex={0}
                        aria-label={`${palette.name} color palette`}
                    >
                        <span className="palette-name">{palette.name}</span>
                        <div className="palette-colors">
                            {palette.colors.map((color: string) => (
                                <div
                                    key={color}
                                    className="palette-swatch"
                                    style={{ background: color }}
                                    aria-label={color}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        )}
    </>
);

// Chart Tab Component
const ChartTab: React.FC<any> = ({ component, projectId, updateComponent, handleLayoutChange }) => (
    <>
        {/* Title field - for all components except Text */}
        {component.type !== 'Text' && (
            <div className="form-group">
                <label className="form-label">标题</label>
                <input
                    className="form-input"
                    value={component.title || ''}
                    onChange={(e) => updateComponent(projectId, component.id, { title: e.target.value })}
                    placeholder="Enter component title"
                    aria-label="Component title"
                />
            </div>
        )}

        {/* Text content - only for Text component */}
        {component.type === 'Text' && (
            <>
                <div className="form-group">
                    <label className="form-label">文本内容</label>
                    <textarea
                        className="form-input"
                        rows={3}
                        value={component.props.text || ''}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, text: e.target.value }
                        })}
                        placeholder="Enter text content"
                        aria-label="Text content"
                        style={{ resize: 'vertical', minHeight: '60px' }}
                    />
                </div>
                <div className="form-row">
                    <div className="form-col">
                        <div className="form-group">
                            <label className="form-label">字体大小</label>
                            <input
                                className="form-input"
                                type="number"
                                min="8"
                                max="200"
                                value={component.props.fontSize || 24}
                                onChange={(e) => updateComponent(projectId, component.id, {
                                    props: { ...component.props, fontSize: parseInt(e.target.value) || 24 }
                                })}
                                aria-label="Font size"
                            />
                        </div>
                    </div>
                    <div className="form-col">
                        <div className="form-group">
                            <label className="form-label">文本颜色</label>
                            <div className="color-picker-row">
                                <div className="color-preview" style={{ background: component.props.color || '#ffffff' }}>
                                    <input
                                        type="color"
                                        value={component.props.color || '#ffffff'}
                                        onChange={(e) => updateComponent(projectId, component.id, {
                                            props: { ...component.props, color: e.target.value }
                                        })}
                                        aria-label="Text color picker"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )}

        {/* Layout - for all components */}
        <div className="form-group">
            <label className="form-label">布局 (Layout)</label>
            <div className="layout-grid">
                {[
                    { key: 'x', label: 'X', desc: 'Horizontal position' },
                    { key: 'y', label: 'Y', desc: 'Vertical position' },
                    { key: 'w', label: 'W', desc: 'Width' },
                    { key: 'h', label: 'H', desc: 'Height' }
                ].map(({ key, label, desc }) => (
                    <div key={key} className="layout-input-group">
                        <span className="layout-label">{label}</span>
                        <input
                            type="number"
                            min="0"
                            className="layout-input"
                            value={component.layout[key]}
                            onChange={(e) => handleLayoutChange(key, parseInt(e.target.value) || 0)}
                            aria-label={desc}
                        />
                    </div>
                ))}
            </div>
        </div>
    </>
);

export default EditorNew;
