const STORAGE_KEY = 'workflowDemoData';

const demoUsers = [
  { id: 'demo-admin', name: 'Alex Morgan', email: 'alex@workflow.demo', role: 'ADMIN' },
  { id: 'demo-member', name: 'Jamie Lee', email: 'jamie@workflow.demo', role: 'MEMBER' },
  { id: 'demo-member-2', name: 'Taylor Kim', email: 'taylor@workflow.demo', role: 'MEMBER' }
];

const seedData = () => ({
  projects: [
    {
      id: 'demo-project-1',
      name: 'Website Redesign',
      description: 'Refresh the product experience with a faster, clearer website.',
      status: 'ACTIVE',
      ownerId: 'demo-admin',
      memberIds: ['demo-admin', 'demo-member', 'demo-member-2']
    },
    {
      id: 'demo-project-2',
      name: 'Mobile App Launch',
      description: 'Prepare the first mobile release for launch.',
      status: 'ACTIVE',
      ownerId: 'demo-admin',
      memberIds: ['demo-admin', 'demo-member']
    }
  ],
  tasks: [
    {
      id: 'demo-task-1',
      projectId: 'demo-project-1',
      title: 'Finalize homepage wireframes',
      description: 'Review the responsive layouts with the product team.',
      status: 'DONE',
      priority: 'HIGH',
      dueDate: '2026-12-28',
      assigneeId: 'demo-member'
    },
    {
      id: 'demo-task-2',
      projectId: 'demo-project-1',
      title: 'Build the new navigation',
      description: 'Implement the updated desktop and mobile navigation.',
      status: 'IN_PROGRESS',
      priority: 'URGENT',
      dueDate: '2027-01-08',
      assigneeId: 'demo-member'
    },
    {
      id: 'demo-task-3',
      projectId: 'demo-project-1',
      title: 'Review accessibility checks',
      description: 'Validate keyboard navigation and color contrast.',
      status: 'TODO',
      priority: 'MEDIUM',
      dueDate: '2027-01-12',
      assigneeId: 'demo-member-2'
    },
    {
      id: 'demo-task-4',
      projectId: 'demo-project-2',
      title: 'Prepare store listing',
      description: 'Collect screenshots and write the release notes.',
      status: 'IN_REVIEW',
      priority: 'HIGH',
      dueDate: '2027-01-10',
      assigneeId: 'demo-member-2'
    },
    {
      id: 'demo-task-5',
      projectId: 'demo-project-2',
      title: 'Run launch readiness review',
      description: 'Confirm owners and dates for the launch checklist.',
      status: 'TODO',
      priority: 'LOW',
      dueDate: '2026-12-30',
      assigneeId: 'demo-member'
    }
  ]
});

const readData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const initialData = seedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(stored);
};

const writeData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const response = (data) => Promise.resolve({ data });
const getCurrentUser = () => JSON.parse(localStorage.getItem('user') || 'null');
const getUser = (id) => demoUsers.find((user) => user.id === id) || null;
const today = () => new Date().toISOString().slice(0, 10);

const formatTask = (task, data) => {
  const project = data.projects.find((item) => item.id === task.projectId);
  const assignee = getUser(task.assigneeId);
  return {
    ...task,
    projectName: project?.name || 'Project',
    assignee,
    overdue: Boolean(task.dueDate && task.dueDate < today() && task.status !== 'DONE'),
    completedAt: task.status === 'DONE' ? task.completedAt || new Date().toISOString() : null
  };
};

const formatProject = (project, data) => ({
  ...project,
  owner: getUser(project.ownerId),
  members: project.memberIds.map(getUser).filter(Boolean),
  taskCount: data.tasks.filter((task) => task.projectId === project.id).length
});

const getTask = (taskId, data) => data.tasks.find((task) => task.id === taskId);
const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const demoAPI = {
  getProjects: () => {
    const data = readData();
    return response(data.projects.map((project) => formatProject(project, data)));
  },

  getProject: (projectId) => {
    const data = readData();
    const project = data.projects.find((item) => item.id === String(projectId));
    if (!project) return Promise.reject(new Error('Project not found'));
    return response(formatProject(project, data));
  },

  createProject: (values) => {
    const data = readData();
    const project = {
      id: makeId('demo-project'),
      name: values.name,
      description: values.description || '',
      status: 'ACTIVE',
      ownerId: getCurrentUser()?.id || 'demo-admin',
      memberIds: [getCurrentUser()?.id || 'demo-admin']
    };
    data.projects.unshift(project);
    writeData(data);
    return response(formatProject(project, data));
  },

  deleteProject: (projectId) => {
    const data = readData();
    data.projects = data.projects.filter((project) => project.id !== String(projectId));
    data.tasks = data.tasks.filter((task) => task.projectId !== String(projectId));
    writeData(data);
    return response({ success: true });
  },

  addMember: (projectId, userId) => {
    const data = readData();
    const project = data.projects.find((item) => item.id === String(projectId));
    if (!project) return Promise.reject(new Error('Project not found'));
    if (!project.memberIds.includes(userId)) project.memberIds.push(userId);
    writeData(data);
    return response(formatProject(project, data));
  },

  removeMember: (projectId, userId) => {
    const data = readData();
    const project = data.projects.find((item) => item.id === String(projectId));
    if (!project) return Promise.reject(new Error('Project not found'));
    project.memberIds = project.memberIds.filter((memberId) => memberId !== userId);
    writeData(data);
    return response(formatProject(project, data));
  },

  getProjectTasks: (projectId) => {
    const data = readData();
    return response(data.tasks
      .filter((task) => task.projectId === String(projectId))
      .map((task) => formatTask(task, data)));
  },

  createTask: (projectId, values) => {
    const data = readData();
    const task = {
      id: makeId('demo-task'),
      projectId: String(projectId),
      title: values.title,
      description: values.description || '',
      status: 'TODO',
      priority: values.priority || 'MEDIUM',
      dueDate: values.dueDate || null,
      assigneeId: values.assigneeId || null
    };
    data.tasks.unshift(task);
    writeData(data);
    return response(formatTask(task, data));
  },

  updateTaskStatus: (taskId, status) => {
    const data = readData();
    const task = getTask(String(taskId), data);
    if (!task) return Promise.reject(new Error('Task not found'));
    task.status = status;
    task.completedAt = status === 'DONE' ? new Date().toISOString() : null;
    writeData(data);
    return response(formatTask(task, data));
  },

  deleteTask: (taskId) => {
    const data = readData();
    data.tasks = data.tasks.filter((task) => task.id !== String(taskId));
    writeData(data);
    return response({ success: true });
  },

  getMyTasks: () => {
    const data = readData();
    const userId = getCurrentUser()?.id;
    return response(data.tasks
      .filter((task) => task.assigneeId === userId)
      .map((task) => formatTask(task, data)));
  },

  getAssignedTasks: () => {
    const data = readData();
    return response(data.tasks.map((task) => formatTask(task, data)));
  },

  getUsers: () => response(demoUsers),

  getDashboard: () => {
    const data = readData();
    const tasks = data.tasks.map((task) => formatTask(task, data));
    const doneTasks = tasks.filter((task) => task.status === 'DONE').length;
    return response({
      totalProjects: data.projects.length,
      totalTasks: tasks.length,
      inProgressTasks: tasks.filter((task) => task.status === 'IN_PROGRESS').length,
      doneTasks,
      overdueTasks: tasks.filter((task) => task.overdue).length,
      recentTasks: tasks.slice(0, 5),
      recentProjects: data.projects.slice(0, 5).map((project) => formatProject(project, data))
    });
  }
};
