import { useState } from 'react';
import './TaskList.css';

function TaskList({ tasks, categories, onToggleTask, onDeleteTask, onEditTask }) {
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editCategory, setEditCategory] = useState('Work');
  const [editPriority, setEditPriority] = useState('Medium');
  const [editDueDate, setEditDueDate] = useState('');

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDesc(task.description);
    setEditCategory(task.category);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate);
  };

  const saveEdit = (id) => {
    if (editTitle.trim() === '' || editDueDate.trim() === '') return;
    onEditTask(id, {
      title: editTitle,
      description: editDesc,
      category: editCategory,
      priority: editPriority,
      dueDate: editDueDate,
    });
    setEditingId(null);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = activeTab === 'All' || task.category === activeTab;
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="task-list-card">
      <div className="task-list-header">
        <h3 className="task-list-title">Your Tasks</h3>

        <div className="task-list-controls">
          <div className="task-search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="category-tabs">
        <button
          className={`tab-btn ${activeTab === 'All' ? 'active' : ''}`}
          onClick={() => setActiveTab('All')}
        >
          All ({tasks.length})
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat} ({tasks.filter((t) => t.category === cat).length})
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-msg">No tasks found.</p>
      ) : (
        <div className="tasks-wrapper">
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-row">
              {editingId === task.id ? (
                <div className="edit-inputs">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="edit-input-title"
                  />
                  <input
                    type="text"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="edit-input-desc"
                  />
                </div>
              ) : (
                <div className="task-main" onClick={() => onToggleTask(task.id)}>
                  <span className={`task-checkbox ${task.completed ? 'checked' : ''}`}>
                    {task.completed && '✓'}
                  </span>
                  <div className="task-info">
                    <span className={`task-title ${task.completed ? 'done' : ''}`}>
                      {task.title}
                    </span>
                    <span className="task-desc">{task.description}</span>
                  </div>
                </div>
              )}

              <div className="task-category-col">
                {editingId === task.id ? (
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={`category-badge ${task.category.toLowerCase()}`}>
                    {task.category}
                  </span>
                )}
              </div>

              <div className={`task-priority ${task.priority.toLowerCase()}`}>
                {editingId === task.id ? (
                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 22V2h11l-1 4h6l-2 7h-6l1-4H6v13H4z" />
                    </svg>
                    <span>{task.priority}</span>
                  </>
                )}
              </div>

              <div className="task-date">
                {editingId === task.id ? (
                  <input
                    type="datetime-local"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                  />
                ) : (
                  task.dueDate.replace('T', ' • ')
                )}
              </div>

              <div className="task-actions">
                {editingId === task.id ? (
                  <>
                    <button
                      className="action-btn save-btn"
                      onClick={() => saveEdit(task.id)}
                      title="Save"
                    >
                      ✓
                    </button>
                    <button
                      className="action-btn cancel-btn"
                      onClick={() => setEditingId(null)}
                      title="Cancel"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="action-btn edit-btn"
                      onClick={() => startEdit(task)}
                      title="Edit task"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </button>

                    <button
                      className="action-btn delete-btn"
                      onClick={() => onDeleteTask(task.id)}
                      title="Delete task"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;