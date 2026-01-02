
import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { dashboardAPI, projectAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

import {
    FolderKanban,
    CheckSquare,
    AlertCircle,
    TrendingUp,
    ArrowRight,
    RefreshCw,
    CheckCircle2,
    CircleDashed,
    CalendarDays,
    Activity,
    Sparkles
} from 'lucide-react';

const statusColors = {
    TODO: '#94a3b8',
    IN_PROGRESS: '#f59e0b',
    IN_REVIEW: '#818cf8',
    DONE: '#22c55e'
};

const StatCard = ({ label, value, icon: Icon, color, subtitle }) => (
    <div className="db-stat-card">
        <div className="db-stat-top">
            <div
                className="db-stat-icon"
                style={{
                    color,
                    background: `${color}15`
                }}
            >
                <Icon size={21} />
            </div>
            <span className="db-stat-indicator">
                <Activity size={13} />
            </span>
        </div>

        <div className="db-stat-value">{value}</div>
        <div className="db-stat-label">{label}</div>

        <div className="db-stat-subtitle">{subtitle}</div>
    </div>
);

const Dashboard = () => {
    const { user, isAdmin } = useAuth();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchDashboard = useCallback(async (manual = false) => {
        if (manual) setRefreshing(true);
        else setLoading(true);

        try {
            const [projectsRes, dashboardRes] = await Promise.all([
                projectAPI.getAll(),
                dashboardAPI.get()
            ]);

            const projects = Array.isArray(projectsRes.data)
                ? projectsRes.data
                : [];

            const dashboard = dashboardRes.data || {};

            setData({
                ...dashboard,
                totalProjects: dashboard.totalProjects ?? projects.length,
                totalTasks: dashboard.totalTasks ?? 0,
                inProgressTasks: dashboard.inProgressTasks ?? 0,
                doneTasks: dashboard.doneTasks ?? 0,
                overdueTasks: dashboard.overdueTasks ?? 0,
                recentTasks: dashboard.recentTasks ?? [],
                recentProjects: dashboard.recentProjects ?? projects.slice(0, 5)
            });

        } catch (error) {
            console.error('Dashboard loading error:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    if (loading) {
        return (
            <div className="db-loading">
                <RefreshCw size={24} className="db-spin" />
                <p>Preparing your workspace...</p>
            </div>
        );
    }

    const completion = data?.totalTasks
        ? Math.round((data.doneTasks / data.totalTasks) * 100)
        : 0;

    const firstName = user?.name?.split(' ')[0] || 'there';

    return (
        <div className="dashboard-page">

            {/* HEADER */}

            <header className="db-header">

                <div>
                    <div className="db-eyebrow">
                        <Sparkles size={14} />
                        WORKSPACE OVERVIEW
                    </div>

                    <h1>
                        Good day, {firstName}
                        <span className="db-wave"> 👋</span>
                    </h1>

                    <p>
                        Here's what's happening with your projects today.
                    </p>
                </div>

                <button
                    className="db-refresh"
                    onClick={() => fetchDashboard(true)}
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? 'db-spin' : ''}
                    />
                    {refreshing ? 'Refreshing' : 'Refresh'}
                </button>

            </header>

            {/* WELCOME BANNER */}

            <section className="db-welcome">

                <div className="db-welcome-content">
                    <span className="db-welcome-tag">
                        YOUR WORKSPACE
                    </span>

                    <h2>
                        Make progress.
                        <br />
                        <span>One task at a time.</span>
                    </h2>

                    <p>
                        Keep your projects organized and your team
                        moving towards better results.
                    </p>

                    <Link to="/projects" className="db-banner-link">
                        Explore projects
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="db-banner-decoration">
                    <div className="db-decoration-circle circle-one" />
                    <div className="db-decoration-circle circle-two" />

                    <div className="db-banner-icon">
                        <FolderKanban size={65} strokeWidth={1.2} />
                    </div>
                </div>

            </section>

            {/* SECTION TITLE */}

            <div className="db-section-heading">
                <div>
                    <h2>Workspace overview</h2>
                    <p>Your project performance at a glance.</p>
                </div>

                <span className="db-live-label">
                    <span />
                    LIVE OVERVIEW
                </span>
            </div>

            {/* STATISTICS */}

            <section className="db-stats-grid">

                <StatCard
                    label="Total Projects"
                    value={data?.totalProjects ?? 0}
                    icon={FolderKanban}
                    color="#818cf8"
                    subtitle="Projects in your workspace"
                />

                <StatCard
                    label="Total Tasks"
                    value={data?.totalTasks ?? 0}
                    icon={CheckSquare}
                    color="#38bdf8"
                    subtitle="Tasks across projects"
                />

                <StatCard
                    label="In Progress"
                    value={data?.inProgressTasks ?? 0}
                    icon={TrendingUp}
                    color="#f59e0b"
                    subtitle="Currently being worked on"
                />

                <StatCard
                    label="Completed"
                    value={data?.doneTasks ?? 0}
                    icon={CheckCircle2}
                    color="#22c55e"
                    subtitle="Successfully completed"
                />

                <StatCard
                    label="Overdue"
                    value={data?.overdueTasks ?? 0}
                    icon={AlertCircle}
                    color="#f87171"
                    subtitle="Tasks past their deadline"
                />

            </section>

            {/* MAIN CONTENT */}

            <section className="db-main-grid">

                {/* RECENT TASKS */}

                <div className="db-panel">

                    <div className="db-panel-header">
                        <div className="db-panel-title">
                            <div className="db-panel-icon purple">
                                <CheckSquare size={18} />
                            </div>

                            <div>
                                <h3>
                                    {isAdmin
                                        ? 'Recently Assigned Tasks'
                                        : 'My Recent Tasks'}
                                </h3>
                                <p>Keep track of your latest work.</p>
                            </div>
                        </div>

                        <Link to="/my-tasks" className="db-view-link">
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="db-panel-body">

                        {!data?.recentTasks?.length ? (
                            <div className="db-empty">
                                <CircleDashed size={30} />
                                <strong>No tasks yet</strong>
                                <span>
                                    Your recent tasks will appear here.
                                </span>
                            </div>
                        ) : (

                            data.recentTasks.map(task => {

                                const color =
                                    statusColors[task.status] || '#94a3b8';

                                return (
                                    <div
                                        className="db-task-row"
                                        key={task.id}
                                    >
                                        <div className="db-task-marker">
                                            <span style={{
                                                background: color
                                            }} />
                                        </div>

                                        <div className="db-task-info">
                                            <strong>{task.title}</strong>

                                            <span>
                                                <FolderKanban size={12} />
                                                {task.projectName || 'Project'}
                                            </span>
                                        </div>

                                        <div className="db-task-badges">

                                            <span
                                                className="db-status"
                                                style={{
                                                    color,
                                                    background: `${color}15`
                                                }}
                                            >
                                                {task.status?.replace('_', ' ') || 'TODO'}
                                            </span>

                                            {task.overdue && (
                                                <span className="db-overdue">
                                                    Overdue
                                                </span>
                                            )}

                                        </div>
                                    </div>
                                );
                            })
                        )}

                    </div>

                </div>

                {/* PROJECTS */}

                <div className="db-panel">

                    <div className="db-panel-header">
                        <div className="db-panel-title">
                            <div className="db-panel-icon blue">
                                <FolderKanban size={18} />
                            </div>

                            <div>
                                <h3>Recent Projects</h3>
                                <p>Your recently updated workspace projects.</p>
                            </div>
                        </div>

                        <Link to="/projects" className="db-view-link">
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="db-panel-body">

                        {!data?.recentProjects?.length ? (
                            <div className="db-empty">
                                <FolderKanban size={30} />
                                <strong>No projects yet</strong>
                                <span>
                                    Your projects will appear here.
                                </span>
                            </div>
                        ) : (

                            data.recentProjects.map(project => (

                                <Link
                                    key={project.id}
                                    to={`/projects/${project.id}`}
                                    className="db-project-row"
                                >

                                    <div className="db-project-icon">
                                        <FolderKanban size={19} />
                                    </div>

                                    <div className="db-project-info">
                                        <strong>{project.name}</strong>

                                        <span>
                                            <CheckSquare size={12} />
                                            {project.taskCount ?? 0} tasks
                                        </span>
                                    </div>

                                    <div className="db-project-end">
                                        <span className="db-project-status">
                                            {project.status || 'ACTIVE'}
                                        </span>

                                        <ArrowRight size={16} />
                                    </div>

                                </Link>

                            ))
                        )}

                    </div>

                </div>

            </section>

            {/* BOTTOM SUMMARY */}

            <section className="db-bottom-card">

                <div className="db-bottom-left">
                    <div className="db-bottom-icon">
                        <TrendingUp size={21} />
                    </div>

                    <div>
                        <h3>Task completion</h3>
                        <p>
                            Your overall workspace completion progress.
                        </p>
                    </div>
                </div>

                <div className="db-progress-section">

                    <div className="db-progress-label">
                        <strong>{completion}%</strong>
                        <span>
                            {data?.doneTasks ?? 0} of {data?.totalTasks ?? 0} tasks completed
                        </span>
                    </div>

                    <div className="db-progress-track">
                        <div
                            className="db-progress-fill"
                            style={{ width: `${completion}%` }}
                        />
                    </div>

                </div>

            </section>

            <div className="db-footer">
                <span>WORKFLOW · WORK SMARTER, TOGETHER.</span>
                <span>
                    <CalendarDays size={13} />
                    YOUR WORKSPACE
                </span>
            </div>

        </div>
    );
};

export default Dashboard;
