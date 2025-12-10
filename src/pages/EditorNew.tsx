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
import { X, BarChart2, Type, Box, Save, CreditCard } from 'lucide-react';
import { 
    BarChartWidget, 
    LineChartWidget, 
    PieChart, 
    TextWidget, 
    StatCardWidget, 
    CardWidget,
    HeatMapWidget,
    RadarChartWidget,
    DashboardWidget,
    ScatterChartWidget,
    FunnelChartWidget,
    WordCloudWidget,
    Pie3DChartWidget,
    ProgressBarWidget,
    TimelineWidget,
    defaultHeatMapProps,
    defaultRadarChartProps,
    defaultDashboardProps,
    defaultScatterChartProps,
    defaultFunnelChartProps,
    defaultWordCloudProps,
    defaultPie3DChartProps,
    defaultProgressBarProps,
    defaultTimelineProps
} from '../components/widgets';
import PropertyPanel from '../components/Editor/PropertyPanel';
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

const DEFAULT_COMPONENT_SIZE = { w: 4, h: 4 };

const DEFAULT_COMPONENT_SIZES = {
    BarChart: { w: 6, h: 4 },
    LineChart: { w: 6, h: 4 },
    PieChart: { w: 4, h: 4 },
    HeatMap: { w: 8, h: 6 },
    RadarChart: { w: 6, h: 6 },
    Dashboard: { w: 4, h: 4 },
    ScatterChart: { w: 6, h: 5 },
    FunnelChart: { w: 6, h: 5 },
    WordCloud: { w: 8, h: 6 },
    Pie3DChart: { w: 6, h: 5 },
    ProgressBar: { w: 4, h: 3 },
    Timeline: { w: 6, h: 5 },
    Card: { w: 4, h: 4 },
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

        // Find the next available position
        const existingLayouts = currentProject.config.components?.map(c => c.layout) || [];
        const maxY = existingLayouts.length > 0 ? Math.max(...existingLayouts.map(l => l.y)) : 0;
        const rows = existingLayouts.filter(l => l.y === maxY);
        const maxXInRow = rows.length > 0 ? Math.max(...rows.map(l => l.x + l.w)) : 0;
        
        // Check if we need a new row
        const maxX = 12; // Grid width
        let x = maxXInRow;
        let y = maxY;
        
        if (x + DEFAULT_COMPONENT_SIZE.w > maxX) {
            x = 0;
            y = maxY + DEFAULT_COMPONENT_SIZE.h;
        }

        const newComponent = {
            id: uuidv4(),
            type,
            layout: { 
                x, 
                y, 
                w: DEFAULT_COMPONENT_SIZE.w, 
                h: DEFAULT_COMPONENT_SIZE.h, 
                i: '' 
            },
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
            case 'PieChart':
                newComponent.props = {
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
                break;
            case 'Card':
                newComponent.props = {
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
                break;
            case 'Container':
                newComponent.props = {
                    title: 'Total Revenue',
                    value: '$45,231',
                    trend: 'up',
                    trendValue: '+20.1%'
                };
                break;
            case 'HeatMap':
                newComponent.props = defaultHeatMapProps;
                break;
            case 'RadarChart':
                newComponent.props = defaultRadarChartProps;
                break;
            case 'Dashboard':
                newComponent.props = defaultDashboardProps;
                break;
            case 'ScatterChart':
                newComponent.props = defaultScatterChartProps;
                break;
            case 'FunnelChart':
                newComponent.props = defaultFunnelChartProps;
                break;
            case 'WordCloud':
                newComponent.props = defaultWordCloudProps;
                break;
            case 'Pie3DChart':
                newComponent.props = defaultPie3DChartProps;
                break;
            case 'ProgressBar':
                newComponent.props = defaultProgressBarProps;
                break;
            case 'Timeline':
                newComponent.props = defaultTimelineProps;
                break;
            case 'FilterPanel':
                newComponent.props = {
                    title: 'Data Filters',
                    filters: [
                        { key: 'category', label: 'Category', type: 'select', options: [
                            { label: 'All', value: 'all' },
                            { label: 'Technology', value: 'tech' },
                            { label: 'Business', value: 'business' }
                        ]},
                        { key: 'dateRange', label: 'Date Range', type: 'dateRange' },
                        { key: 'search', label: 'Search', type: 'input', placeholder: 'Search...' }
                    ],
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16
                };
                break;
            case 'SearchBar':
                newComponent.props = {
                    title: 'Search',
                    placeholder: 'Search components...',
                    allowClear: true,
                    showClearButton: true,
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16
                };
                break;
            case 'Tabs':
                newComponent.props = {
                    title: 'Tabbed Content',
                    items: [
                        { key: '1', label: 'Overview', children: 'Overview content here' },
                        { key: '2', label: 'Details', children: 'Detailed information here' },
                        { key: '3', label: 'Settings', children: 'Configuration options here' }
                    ],
                    defaultActiveKey: '1',
                    type: 'card',
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16
                };
                break;
            case 'ResponsiveGrid':
                newComponent.props = {
                    title: 'Grid Layout',
                    items: [
                        { key: '1', span: 8, children: 'Grid Item 1' },
                        { key: '2', span: 8, children: 'Grid Item 2' },
                        { key: '3', span: 8, children: 'Grid Item 3' }
                    ],
                    gutter: 16,
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16
                };
                break;
            case 'DateRangePicker':
                newComponent.props = {
                    title: 'Date Range',
                    showClearButton: true,
                    showQuickSelect: true,
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16
                };
                break;
            case 'Accordion':
                newComponent.props = {
                    title: 'FAQ Section',
                    items: [
                        { key: '1', header: 'What is this dashboard?', children: 'This is a comprehensive dashboard builder application.' },
                        { key: '2', header: 'How to add components?', children: 'Right-click anywhere and select components from the context menu.' },
                        { key: '3', header: 'Can I customize components?', children: 'Yes, select any component and use the property panel to customize.' }
                    ],
                    defaultActiveKey: '1',
                    accordion: true,
                    backgroundColor: 'rgba(13, 27, 50, 0.8)',
                    borderColor: 'rgba(0, 216, 255, 0.3)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 16
                };
                break;
        }

        addComponent(currentProject.id, newComponent);
        selectComponent(newComponent.id);
        message.success(`${type} added successfully`);
    }, [currentProject, addComponent, selectComponent, DEFAULT_COMPONENT_SIZE]);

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
            case 'PieChart':
                return <PieChart {...commonProps} />;
            case 'HeatMap':
                return <HeatMapWidget 
                    {...commonProps} 
                    data={component.props.data}
                    xAxisData={component.props.xAxisData}
                    yAxisData={component.props.yAxisData}
                />;
            case 'RadarChart':
                return <RadarChartWidget 
                    {...commonProps} 
                    data={component.props.data}
                    indicators={component.props.indicators}
                    showLegend={component.props.showLegend}
                />;
            case 'ProgressBar':
                return <ProgressBarWidget 
                    {...commonProps} 
                    value={component.props.value}
                    max={component.props.max}
                    status={component.props.status}
                    showInfo={component.props.showInfo}
                    color={component.props.color}
                />;
            case 'Timeline':
                return <TimelineWidget 
                    {...commonProps} 
                    items={component.props.items}
                    mode={component.props.mode}
                    showTime={component.props.showTime}
                />;
            case 'Dashboard':
                return <DashboardWidget 
                    {...commonProps} 
                    value={component.props.value}
                    max={component.props.max}
                    min={component.props.min}
                    unit={component.props.unit}
                    color={component.props.color}
                />;
            case 'ScatterChart':
                return <ScatterChartWidget 
                    {...commonProps} 
                    data={component.props.data}
                    xAxisName={component.props.xAxisName}
                    yAxisName={component.props.yAxisName}
                    color={component.props.color}
                />;
            case 'FunnelChart':
                return <FunnelChartWidget 
                    {...commonProps} 
                    data={component.props.data}
                    showLegend={component.props.showLegend}
                />;
            case 'WordCloud':
                return <WordCloudWidget 
                    {...commonProps} 
                    data={component.props.data}
                    color={component.props.color}
                />;
            case 'Pie3DChart':
                return <Pie3DChartWidget 
                    {...commonProps} 
                    data={component.props.data}
                    showLegend={component.props.showLegend}
                />;
            case 'Card':
                return <CardWidget {...commonProps} />;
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
                            onSelect={() => handleAddComponent('PieChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Pie Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('HeatMap')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Heat Map
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('RadarChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Radar Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('ProgressBar')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Progress Bar
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('Timeline')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Timeline
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('Dashboard')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Dashboard
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('ScatterChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Scatter Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('FunnelChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Funnel Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('WordCloud')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Word Cloud
                        </ContextMenu.Item>
                        <ContextMenu.Item
                            className="context-menu-item"
                            onSelect={() => handleAddComponent('Pie3DChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> 3D Pie Chart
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
                        <PropertyPanel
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

export default EditorNew;
