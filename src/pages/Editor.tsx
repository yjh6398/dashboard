import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Layout, Button, Spin, Tooltip } from 'antd';
import { ArrowLeft, Save, Layers, Settings, BarChart2, Type, Image as ImageIcon, Box } from 'lucide-react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { v4 as uuidv4 } from 'uuid';
import classNames from 'classnames';
import { BarChartWidget, LineChartWidget, TextWidget, StatCardWidget } from '../components/widgets';
import type { ComponentType } from '../types';
import './Editor.css';

const ResponsiveGridLayout = WidthProvider(Responsive);
const { Header, Sider, Content } = Layout;

const Editor: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {
        currentProject,
        setCurrentProject,
        addComponent,
        updateComponentLayout,
        selectedComponentId,
        selectComponent
    } = useStore();

    useEffect(() => {
        if (id) {
            setCurrentProject(id);
        }
    }, [id, setCurrentProject]);

    const handleAddComponent = (type: ComponentType) => {
        if (!currentProject) return;

        const newComponent = {
            id: uuidv4(),
            type,
            layout: { x: 0, y: 0, w: 4, h: 4, i: '' }, // i will be set to id
            props: {},
            title: `New ${type}`
        };
        newComponent.layout.i = newComponent.id;

        // Set default props based on type
        if (type === 'Text') {
            newComponent.props = { text: 'Hello World', fontSize: 24, color: '#fff' };
            newComponent.layout = { x: 0, y: 0, w: 4, h: 2, i: newComponent.id };
        } else if (type === 'BarChart' || type === 'LineChart') {
            newComponent.props = {
                title: `${type} Title`,
                data: [12, 19, 3, 5, 2, 3],
                categories: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange']
            };
        } else if (type === 'Container') { // Using Container for StatCard for now
            newComponent.props = { title: 'Total Revenue', value: '$45,231', trend: 'up', trendValue: '+20.1%' };
            newComponent.layout = { x: 0, y: 0, w: 3, h: 3, i: newComponent.id };
        }

        addComponent(currentProject.id, newComponent);
    };

    const onLayoutChange = (layout: any[]) => {
        if (currentProject) {
            updateComponentLayout(currentProject.id, layout);
        }
    };

    const renderComponent = (component: any) => {
        const commonProps = {
            id: component.id,
            title: component.props.title || component.title,
            config: component.props,
            style: { pointerEvents: 'none' } as React.CSSProperties // Disable pointer events for drag
        };

        switch (component.type) {
            case 'BarChart': return <BarChartWidget {...commonProps} />;
            case 'LineChart': return <LineChartWidget {...commonProps} />;
            case 'Text': return <TextWidget {...commonProps} />;
            case 'Container': return <StatCardWidget {...commonProps} />;
            default: return <div className="text-white flex items-center justify-center h-full">Unknown Component</div>;
        }
    };

    if (!currentProject) {
        return (
            <div className="loading-container">
                <Spin size="large" />
            </div>
        );
    }

    return (
        <Layout className="editor-layout">
            <Header className="editor-header">
                <div className="header-left">
                    <Button
                        type="text"
                        icon={<ArrowLeft className="text-slate-400" size={20} />}
                        onClick={() => navigate('/')}
                    />
                    <h1 className="header-title">{currentProject.name}</h1>
                </div>
                <div className="header-right">
                    <Button type="primary" icon={<Save size={16} />} style={{ background: '#2563eb' }}>
                        Save
                    </Button>
                </div>
            </Header>
            <Layout>
                <Sider width={60} className="editor-sider-left">
                    <Tooltip title="Charts" placement="right">
                        <Button type="text" icon={<BarChart2 color="#94a3b8" size={24} />} />
                    </Tooltip>
                    <Tooltip title="Text" placement="right">
                        <Button type="text" icon={<Type color="#94a3b8" size={24} />} />
                    </Tooltip>
                    <Tooltip title="Media" placement="right">
                        <Button type="text" icon={<ImageIcon color="#94a3b8" size={24} />} />
                    </Tooltip>
                    <Tooltip title="Layers" placement="right">
                        <Button type="text" icon={<Layers color="#94a3b8" size={24} />} />
                    </Tooltip>
                    <Tooltip title="Settings" placement="right">
                        <Button type="text" icon={<Settings color="#94a3b8" size={24} />} />
                    </Tooltip>
                </Sider>
                <Sider width={250} className="editor-sider-components">
                    <div className="p-4">
                        <h3 className="text-slate-400 text-xs font-bold uppercase mb-4">Components</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <Button className="component-btn" onClick={() => handleAddComponent('BarChart')}>
                                <BarChart2 size={16} />
                                <span>Bar</span>
                            </Button>
                            <Button className="component-btn" onClick={() => handleAddComponent('LineChart')}>
                                <BarChart2 size={16} />
                                <span>Line</span>
                            </Button>
                            <Button className="component-btn" onClick={() => handleAddComponent('Text')}>
                                <Type size={16} />
                                <span>Text</span>
                            </Button>
                            <Button className="component-btn" onClick={() => handleAddComponent('Container')}>
                                <Box size={16} />
                                <span>Stat</span>
                            </Button>
                        </div>
                    </div>
                </Sider>
                <Content className="editor-content" onClick={() => selectComponent(null)}>
                    <div
                        className="canvas-container"
                        style={{
                            width: currentProject.config.width * 0.7,
                            height: currentProject.config.height * 0.7,
                            transform: 'scale(1)',
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="canvas-info">
                            Canvas: {currentProject.config.width} x {currentProject.config.height}
                        </div>

                        <ResponsiveGridLayout
                            className="layout"
                            layouts={{ lg: currentProject.config.components.map(c => c.layout) }}
                            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                            rowHeight={60}
                            width={currentProject.config.width * 0.7}
                            onLayoutChange={onLayoutChange}
                            draggableHandle=".drag-handle"
                        >
                            {currentProject.config.components.map((component) => (
                                <div
                                    key={component.id}
                                    className={classNames("grid-item", { "selected": selectedComponentId === component.id })}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        selectComponent(component.id);
                                    }}
                                >
                                    <div className="drag-handle">:::</div>
                                    <div className="component-content">
                                        {renderComponent(component)}
                                    </div>
                                </div>
                            ))}
                        </ResponsiveGridLayout>
                    </div>
                </Content>
                <Sider width={300} className="editor-sider-right">
                    {selectedComponentId ? (
                        <PropertyPanel />
                    ) : (
                        <div className="placeholder-text">
                            Select a component to edit properties
                        </div>
                    )}
                </Sider>
            </Layout>
        </Layout>
    );
};

const PropertyPanel: React.FC = () => {
    const { currentProject, selectedComponentId, updateComponent, updateComponentLayout } = useStore();

    const component = currentProject?.config.components.find(c => c.id === selectedComponentId);

    if (!component || !currentProject) return null;

    const handleLayoutChange = (key: string, value: number) => {
        const newLayout = { ...component.layout, [key]: value };
        updateComponentLayout(currentProject.id, [{ ...newLayout, i: component.id }]);
    };

    const handlePropChange = (key: string, value: any) => {
        updateComponent(currentProject.id, component.id, {
            props: { ...component.props, [key]: value }
        });
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateComponent(currentProject.id, component.id, { title: e.target.value });
    };

    return (
        <div className="p-4 text-white">
            <h3 className="text-white mb-4 font-semibold border-b border-slate-700 pb-2">Properties</h3>

            <div className="mb-4">
                <label className="block text-xs text-slate-400 mb-1">Component ID</label>
                <div className="text-xs text-slate-500 font-mono">{component.id.slice(0, 8)}</div>
            </div>

            <div className="mb-4">
                <label className="block text-xs text-slate-400 mb-1">Title</label>
                <input
                    className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:border-blue-500 outline-none"
                    value={component.title || ''}
                    onChange={handleTitleChange}
                />
            </div>

            <div className="mb-4">
                <label className="block text-xs text-slate-400 mb-1">Layout</label>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <span className="text-xs text-slate-500 mr-1">X</span>
                        <input
                            type="number"
                            className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                            value={component.layout.x}
                            onChange={(e) => handleLayoutChange('x', parseInt(e.target.value))}
                        />
                    </div>
                    <div>
                        <span className="text-xs text-slate-500 mr-1">Y</span>
                        <input
                            type="number"
                            className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                            value={component.layout.y}
                            onChange={(e) => handleLayoutChange('y', parseInt(e.target.value))}
                        />
                    </div>
                    <div>
                        <span className="text-xs text-slate-500 mr-1">W</span>
                        <input
                            type="number"
                            className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                            value={component.layout.w}
                            onChange={(e) => handleLayoutChange('w', parseInt(e.target.value))}
                        />
                    </div>
                    <div>
                        <span className="text-xs text-slate-500 mr-1">H</span>
                        <input
                            type="number"
                            className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                            value={component.layout.h}
                            onChange={(e) => handleLayoutChange('h', parseInt(e.target.value))}
                        />
                    </div>
                </div>
            </div>

            <div className="mb-4 border-t border-slate-700 pt-4">
                <h4 className="text-sm font-medium mb-3 text-slate-300">Configuration</h4>

                {component.type === 'Text' && (
                    <>
                        <div className="mb-3">
                            <label className="block text-xs text-slate-400 mb-1">Content</label>
                            <textarea
                                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white h-20"
                                value={component.props.text || ''}
                                onChange={(e) => handlePropChange('text', e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block text-xs text-slate-400 mb-1">Font Size</label>
                            <input
                                type="number"
                                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                                value={component.props.fontSize || 24}
                                onChange={(e) => handlePropChange('fontSize', parseInt(e.target.value))}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block text-xs text-slate-400 mb-1">Color</label>
                            <input
                                type="color"
                                className="w-full bg-slate-800 border border-slate-600 rounded h-8 cursor-pointer"
                                value={component.props.color || '#ffffff'}
                                onChange={(e) => handlePropChange('color', e.target.value)}
                            />
                        </div>
                    </>
                )}

                {(component.type === 'BarChart' || component.type === 'LineChart') && (
                    <div className="text-xs text-slate-500 italic">
                        Data configuration coming soon.
                    </div>
                )}

                {component.type === 'Container' && (
                    <>
                        <div className="mb-3">
                            <label className="block text-xs text-slate-400 mb-1">Value</label>
                            <input
                                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                                value={component.props.value || ''}
                                onChange={(e) => handlePropChange('value', e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block text-xs text-slate-400 mb-1">Trend Value</label>
                            <input
                                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm text-white"
                                value={component.props.trendValue || ''}
                                onChange={(e) => handlePropChange('trendValue', e.target.value)}
                            />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Editor;
