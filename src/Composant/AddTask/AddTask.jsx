import { useState } from 'react';
import './AddTask.css';

function AddTask({ onAddTask, categories, onAddCategory }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  const [isAddingCat, setIsAddingCat] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  const handleCategoryChange = (e) => {
    if (e.target.value === '__new__') {
      setIsAddingCat(true);
    } else {
      setCategory(e.target.value);
      setIsAddingCat(false);
    }
  };

  const handleAddNewCategory = () => {
    const trimmed = newCatName.trim();
    if (trimmed === '') return;
    onAddCategory(trimmed);
    setCategory(trimmed);
    setNewCatName('');
    setIsAddingCat(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === '' || dueDate.trim() === '') return;

    onAddTask({
      id: Date.now(),
      title,
      description,
      category,
      priority,
      dueDate,
      completed: false,
    });

    setTitle('');
    setDescription('');
    setCategory(categories[0] || 'Work');
    setPriority('Medium');
    setDueDate('');
  };

  return (
    <div className="add-task-card">
      <div className="add-task-header">
        <span className="add-task-icon">+</span>
        <h3 className="add-task-title">Add a New Task</h3>
      </div>

      <form className="add-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Task description (optional)..."
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <div className="form-row-bottom">
          <select value={isAddingCat ? '__new__' : category} onChange={handleCategoryChange}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="__new__">+ New Category...</option>
          </select>

          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <button type="submit" className="add-task-btn">
            Add Task
          </button>
        </div>

        {isAddingCat && (
          <div className="new-cat-row">
            <input
              type="text"
              placeholder="New category name..."
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
            />
            <button type="button" className="new-cat-add-btn" onClick={handleAddNewCategory}>
              Add
            </button>
            <button type="button" className="new-cat-cancel-btn" onClick={() => setIsAddingCat(false)}>
              ✕
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

export default AddTask;