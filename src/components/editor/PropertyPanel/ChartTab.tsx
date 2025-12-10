import React from 'react';

interface ChartTabProps {
    component: any;
    projectId: string;
    updateComponent: (projectId: string, componentId: string, updates: any) => void;
    handleLayoutChange: (key: string, value: number) => void;
}

/**
 * ChartTab Component
 * 图表选项卡 - 处理组件特定属性和布局配置
 */
export const ChartTab: React.FC<ChartTabProps> = ({ component, projectId, updateComponent, handleLayoutChange }) => (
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

export default ChartTab;
