import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Plus, Trash2, MonitorPlay } from 'lucide-react';
import { Button, Modal, Input, Card, Typography, Empty } from 'antd';
import dayjs from 'dayjs';
import './Home.css';

const { Title, Text } = Typography;

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { projects, addProject, deleteProject, setCurrentProject } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [newProjectDesc, setNewProjectDesc] = useState('');

    const handleCreate = () => {
        if (newProjectName.trim()) {
            addProject(newProjectName, newProjectDesc);
            setIsModalOpen(false);
            setNewProjectName('');
            setNewProjectDesc('');
        }
    };

    const handleEdit = (id: string) => {
        setCurrentProject(id);
        navigate(`/editor/${id}`);
    };

    return (
        <div className="home-container">
            <div className="home-content">
                <div className="header-section">
                    <div>
                        <Title level={2} style={{ color: '#fff', marginBottom: 0 }}>Dashboard Projects</Title>
                        <Text style={{ color: '#94a3b8' }}>Manage and create your data visualizations</Text>
                    </div>
                    <Button
                        type="primary"
                        icon={<Plus size={16} />}
                        size="large"
                        onClick={() => setIsModalOpen(true)}
                        style={{ background: '#3b82f6' }}
                    >
                        New Project
                    </Button>
                </div>

                {projects.length === 0 ? (
                    <div className="empty-state">
                        <Empty
                            image={Empty.PRESENTED_IMAGE_SIMPLE}
                            description={<span style={{ color: '#94a3b8' }}>No projects found</span>}
                        />
                        <Button type="primary" style={{ marginTop: 16 }} onClick={() => setIsModalOpen(true)}>
                            Create your first dashboard
                        </Button>
                    </div>
                ) : (
                    <div className="project-grid">
                        {projects.map((project) => (
                            <Card
                                key={project.id}
                                hoverable
                                className="project-card"
                                styles={{ body: { padding: 0 } }}
                                variant="borderless"
                            >
                                <div
                                    className="card-thumbnail"
                                    onClick={() => handleEdit(project.id)}
                                >
                                    <MonitorPlay size={48} color="#475569" />
                                    <div className="edit-overlay">
                                        <Button type="primary" shape="round">Edit Dashboard</Button>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="card-header">
                                        <h3 className="project-title">{project.name}</h3>
                                        <Button
                                            type="text"
                                            danger
                                            icon={<Trash2 size={16} />}
                                            onClick={(e) => { e.stopPropagation(); deleteProject(project.id); }}
                                        />
                                    </div>
                                    <p className="project-desc">
                                        {project.description || 'No description'}
                                    </p>
                                    <div className="card-footer">
                                        <span>Updated {dayjs(project.updatedAt).fromNow()}</span>
                                        <span>ID: {project.id.slice(0, 6)}</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                <Modal
                    title="Create New Project"
                    open={isModalOpen}
                    onOk={handleCreate}
                    onCancel={() => setIsModalOpen(false)}
                    okText="Create"
                    okButtonProps={{ style: { background: '#3b82f6' } }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '16px 0' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>Project Name</label>
                            <Input
                                placeholder="e.g. Q4 Sales Report"
                                value={newProjectName}
                                onChange={(e) => setNewProjectName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>Description</label>
                            <Input.TextArea
                                placeholder="Optional description"
                                value={newProjectDesc}
                                onChange={(e) => setNewProjectDesc(e.target.value)}
                            />
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    );
};

export default Home;
