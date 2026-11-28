import { useState, useEffect } from 'react'
import './App.css'
import Header from './Composant/Header/Header'
import Sidebar from './Composant/Sidebar/Sidebar'
import StatCard from './Composant/StatCard/StatCard'
import TaskList from './Composant/TaskList/TaskList'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import AddTask from './Composant/AddTask/AddTask'

const defaultTasks = [
  {
    id: 1,
    title: 'Learn React basics',
    description: 'Follow the official tutorial',
    category: 'Learning',
    priority: 'High',
    dueDate: '2026-11-28T14:00',
    completed: false,
  },
  {
    id: 2,
    title: 'Finish the dashboard UI',
    description: 'Complete the design',
    category: 'Work',
    priority: 'Medium',
    dueDate: '2023-10-27T10:00',
    completed: true,
  },
  {
    id: 3,
    title: 'Go to the gym',
    description: 'Chest and back workout',
    category: 'Personal',
    priority: 'Low',
    dueDate: '2023-10-28T08:00',
    completed: false,
  },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : defaultTasks;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('categories');
    return saved ? JSON.parse(saved) : ['Work', 'Personal', 'Learning'];
  });

  const [showMobileAdd, setShowMobileAdd] = useState(false);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  const addCategory = (newCat) => {
    const trimmed = newCat.trim();
    if (trimmed !== '' && !categories.includes(trimmed)) {
      setCategories([...categories, trimmed]);
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, updatedFields) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, ...updatedFields } : task
      )
    );
  };

  
  const hour = new Date().getHours();
  const greeting = hour < 12
    ? { title: 'Good morning! 👋', subtitle: "Here's what's happening with your tasks today." }
    : hour < 18
    ? { title: 'Good afternoon! ☀️', subtitle: "Here's what's happening with your tasks today." }
    : { title: 'Good evening! 🌙', subtitle: "Keep going! You're doing great." };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        
        <div className="greeting-section">
          <h1>{greeting.title}</h1>
          <p>{greeting.subtitle}</p>
        </div>

        <div className="stats-grid">
          <StatCard
            title="Total Tasks"
            value={totalTasks}
            icon={
              <div className="icon-box purple">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="#635bff" />
                  <path d="M8.5 12.5L10.8 14.8L15.5 9.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            }
          />

          <StatCard
            title="Completed"
            value={completedTasks}
            icon={
              <div className="icon-box green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#10b981" />
                  <path d="M8.5 12.5L10.8 14.8L15.5 9.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            }
          />

          <StatCard
            title="Pending"
            value={pendingTasks}
            icon={
              <div className="icon-box orange">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#f59e0b" />
                  <path d="M12 7.5V12L15 14" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            }
          />

          <StatCard
            title="Completion Rate"
            value={`${completionRate}%`}
            icon={
              <div style={{ width: 48, height: 48 }}>
                <CircularProgressbar
                  value={completionRate}
                  strokeWidth={12}
                  styles={buildStyles({
                    pathColor: '#635bff',
                    trailColor: '#e2e8f0',
                    strokeLinecap: 'round',
                  })}
                />
              </div>
            }
          />
        </div>

        <button
          className="mobile-add-btn"
          onClick={() => setShowMobileAdd(!showMobileAdd)}
        >
          {showMobileAdd ? '✕ Close' : '+ Add Task'}
        </button>

        <div className="tasks-section">
          <div className={`add-task-wrapper ${showMobileAdd ? 'open' : ''}`}>
            <AddTask
              onAddTask={(newTask) => {
                setTasks([newTask, ...tasks]);
                setShowMobileAdd(false);
              }}
              categories={categories}
              onAddCategory={addCategory}
            />
          </div>

          <TaskList
            tasks={tasks}
            categories={categories}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onEditTask={editTask}
          />
        </div>
      </div>
    </div>
  )
}

export default App