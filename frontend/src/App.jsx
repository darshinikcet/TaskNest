
import { useEffect, useState } from 'react';
import API from './services/api';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activePage, setActivePage] = useState('Dashboard');

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [status, setStatus] = useState('Pending');
    const [dueDate, setDueDate] = useState('');
    const [editId, setEditId] = useState(null);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [sort, setSort] = useState('newest');

    const fetchTasks = async () => {
        try {
            const response = await API.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.log('Error fetching tasks:', error);
            alert('Unable to load tasks. Please check your backend.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const clearForm = () => {
        setTitle('');
        setDescription('');
        setPriority('Medium');
        setStatus('Pending');
        setDueDate('');
        setEditId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert('Please enter a task title');
            return;
        }

        const taskData = {
            title: title.trim(),
            description,
            priority,
            status,
            dueDate: dueDate || undefined
        };

        try {
            if (editId) {
                await API.patch(`/tasks/${editId}`, taskData);
                alert('Task updated successfully');
            } else {
                await API.post('/tasks', taskData);
                alert('Task added successfully');
            }

            clearForm();
            await fetchTasks();
            setActivePage('My Tasks');
        } catch (error) {
            console.log('Error saving task:', error);
            alert(error.response?.data?.message || 'Unable to save task');
        }
    };

    const editTask = (task) => {
        setTitle(task.title);
        setDescription(task.description || '');
        setPriority(task.priority);
        setStatus(task.status);
        setDueDate(
            task.dueDate
                ? new Date(task.dueDate).toISOString().split('T')[0]
                : ''
        );
        setEditId(task._id);
        setActivePage('Dashboard');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const deleteTask = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/tasks/${id}`);
            alert('Task deleted successfully');
            await fetchTasks();
        } catch (error) {
            console.log('Error deleting task:', error);
            alert('Unable to delete task');
        }
    };

    const filteredTasks = tasks
        .filter((task) => {
            const matchesSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === 'All' || task.status === statusFilter;

            const matchesPriority =
                priorityFilter === 'All' || task.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        })
        .sort((a, b) => {
            if (sort === 'oldest') {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (sort === 'dueDate') {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            }

            return new Date(b.createdAt) - new Date(a.createdAt);
        });

    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter(
        (task) => task.status === 'Pending'
    ).length;
    const inProgressTasks = tasks.filter(
        (task) => task.status === 'In Progress'
    ).length;
    const completedTasks = tasks.filter(
        (task) => task.status === 'Completed'
    ).length;

    const completionRate = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    const navigation = ['Dashboard', 'My Tasks', 'Task Overview'];

    return (
        <div className="app">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">T</div>
                    <h2>TaskNest</h2>
                </div>

                <p className="nav-heading">MENU</p>

                <nav>
                    {navigation.map((page) => (
                        <button
                            key={page}
                            className={`nav-link ${activePage === page ? 'active' : ''}`}
                            onClick={() => setActivePage(page)}
                        >
                            <span className="nav-symbol">
                                {page === 'Dashboard' ? '⌂' :
                                    page === 'My Tasks' ? '✓' : '▥'}
                            </span>
                            {page}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="footer-icon">✦</div>
                    <p>Stay organized.</p>
                    <p>Get things done.</p>
                </div>
            </aside>

            <main className="main">

                <header className="page-header">
                    <div className="welcome">
                        <span className="welcome-label">YOUR PRODUCTIVITY SPACE</span>
                        <h1>
                            {activePage === 'Dashboard' ? 'Dashboard' :
                                activePage === 'My Tasks' ? 'My Tasks' :
                                    'Task Overview'}
                        </h1>
                        <p>
                            {activePage === 'Dashboard'
                                ? 'Manage your tasks and stay productive.'
                                : activePage === 'My Tasks'
                                    ? 'View, organize and manage all your tasks.'
                                    : 'Track your progress and productivity.'}
                        </p>
                    </div>

                    <div className="date-label">
                        {new Date().toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                        })}
                    </div>
                </header>

                {activePage === 'Dashboard' && (
                    <>
                        <section className="cards">
                            <div className="card">
                                <div className="card-icon purple">▦</div>
                                <h3>Total Tasks</h3>
                                <h2>{totalTasks}</h2>
                            </div>

                            <div className="card">
                                <div className="card-icon orange">◷</div>
                                <h3>Pending</h3>
                                <h2>{pendingTasks}</h2>
                            </div>

                            <div className="card">
                                <div className="card-icon blue">↗</div>
                                <h3>In Progress</h3>
                                <h2>{inProgressTasks}</h2>
                            </div>

                            <div className="card">
                                <div className="card-icon green">✓</div>
                                <h3>Completed</h3>
                                <h2>{completedTasks}</h2>
                            </div>
                        </section>

                        <section className="form-section">
                            <div className="section-heading">
                                <div>
                                    <h2>{editId ? 'Update Task' : 'Create a New Task'}</h2>
                                    <p>Add your work and keep everything organized.</p>
                                </div>
                            </div>

                            <form className="task-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Task Title</label>
                                    <input
                                        type="text"
                                        placeholder="Enter task title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Priority</label>
                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value)}
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Status</label>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Due Date</label>
                                    <input
                                        type="date"
                                        value={dueDate}
                                        onChange={(e) => setDueDate(e.target.value)}
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label>Description</label>
                                    <textarea
                                        placeholder="Write a short description..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>

                                <div className="form-buttons full-width">
                                    <button type="submit" className="primary-btn">
                                        {editId ? 'Update Task' : '+ Add Task'}
                                    </button>

                                    {editId && (
                                        <button
                                            type="button"
                                            className="cancel-btn"
                                            onClick={clearForm}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </section>

                        <section className="recent-section">
                            <div className="section-heading">
                                <div>
                                    <h2>Recent Tasks</h2>
                                    <p>Your latest added tasks.</p>
                                </div>
                                <button
                                    className="text-btn"
                                    onClick={() => setActivePage('My Tasks')}
                                >
                                    View all tasks →
                                </button>
                            </div>

                            {loading ? (
                                <p className="message">Loading tasks...</p>
                            ) : tasks.length === 0 ? (
                                <p className="message">No tasks yet. Add your first task above!</p>
                            ) : (
                                <div className="task-list">
                                    {[...tasks]
                                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                                        .slice(0, 4)
                                        .map((task) => (
                                            <div className="task-item" key={task._id}>
                                                <div className="task-heading">
                                                    <h3>{task.title}</h3>
                                                    <span className={`priority ${task.priority.toLowerCase()}`}>
                                                        {task.priority}
                                                    </span>
                                                </div>
                                                <p>{task.description || 'No description added.'}</p>
                                                <div className="task-details">
                                                    <span>Status: {task.status}</span>
                                                    <span>
                                                        Due Date: {task.dueDate
                                                            ? new Date(task.dueDate).toLocaleDateString()
                                                            : 'Not set'}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            )}
                        </section>
                    </>
                )}

                {activePage === 'My Tasks' && (
                    <section className="tasks-section">
                        <div className="section-heading">
                            <div>
                                <h2>All Tasks</h2>
                                <p>You have {totalTasks} tasks in total.</p>
                            </div>
                            <button
                                className="primary-btn"
                                onClick={() => {
                                    clearForm();
                                    setActivePage('Dashboard');
                                }}
                            >
                                + Add New Task
                            </button>
                        </div>

                        <div className="filters">
                            <input
                                type="text"
                                placeholder="Search tasks..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="All">All Status</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>

                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                            >
                                <option value="All">All Priorities</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>

                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                                <option value="dueDate">Due Date</option>
                            </select>
                        </div>

                        {loading ? (
                            <p className="message">Loading tasks...</p>
                        ) : filteredTasks.length === 0 ? (
                            <p className="message">No tasks found.</p>
                        ) : (
                            <div className="task-list">
                                {filteredTasks.map((task) => (
                                    <div className="task-item" key={task._id}>
                                        <div className="task-heading">
                                            <h3>{task.title}</h3>
                                            <span className={`priority ${task.priority.toLowerCase()}`}>
                                                {task.priority}
                                            </span>
                                        </div>

                                        <p>{task.description || 'No description added.'}</p>

                                        <div className="task-details">
                                            <span>Status: {task.status}</span>
                                            <span>
                                                Due Date: {task.dueDate
                                                    ? new Date(task.dueDate).toLocaleDateString()
                                                    : 'Not set'}
                                            </span>
                                        </div>

                                        <div className="task-actions">
                                            <button onClick={() => editTask(task)}>
                                                Edit
                                            </button>
                                            <button
                                                className="delete-btn"
                                                onClick={() => deleteTask(task._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {activePage === 'Task Overview' && (
                    <section className="overview-section">
                        <div className="overview-card">
                            <h2>Overall Progress</h2>
                            <p>Keep moving forward, one task at a time.</p>

                            <div className="progress-number">
                                {completionRate}%
                            </div>

                            <div className="progress-track">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${completionRate}%` }}
                                />
                            </div>

                            <p className="progress-caption">
                                {completedTasks} out of {totalTasks} tasks completed.
                            </p>
                        </div>

                        <div className="overview-grid">
                            <div className="overview-item">
                                <span className="overview-dot purple-dot" />
                                <div>
                                    <h3>{totalTasks}</h3>
                                    <p>Total Tasks</p>
                                </div>
                            </div>

                            <div className="overview-item">
                                <span className="overview-dot orange-dot" />
                                <div>
                                    <h3>{pendingTasks}</h3>
                                    <p>Pending Tasks</p>
                                </div>
                            </div>

                            <div className="overview-item">
                                <span className="overview-dot blue-dot" />
                                <div>
                                    <h3>{inProgressTasks}</h3>
                                    <p>In Progress</p>
                                </div>
                            </div>

                            <div className="overview-item">
                                <span className="overview-dot green-dot" />
                                <div>
                                    <h3>{completedTasks}</h3>
                                    <p>Completed Tasks</p>
                                </div>
                            </div>
                        </div>

                        <div className="overview-card priority-summary">
                            <h2>Priority Summary</h2>
                            <p>Tasks grouped by their priority level.</p>

                            <div className="priority-row">
                                <span>High Priority</span>
                                <strong>{tasks.filter((task) => task.priority === 'High').length}</strong>
                            </div>
                            <div className="priority-row">
                                <span>Medium Priority</span>
                                <strong>{tasks.filter((task) => task.priority === 'Medium').length}</strong>
                            </div>
                            <div className="priority-row">
                                <span>Low Priority</span>
                                <strong>{tasks.filter((task) => task.priority === 'Low').length}</strong>
                            </div>
                        </div>
                    </section>
                )}

                <footer className="main-footer">
                    TaskNest · Stay organized. Get things done.
                </footer>

            </main>
        </div>
    );
}

export default App;

