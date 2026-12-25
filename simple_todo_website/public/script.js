const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const emptyMessage = document.getElementById('empty-message');
const taskCount = document.getElementById('task-count');
const completedCount = document.getElementById('completed-count');

async function api(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function render(tasks) {
  list.innerHTML = '';
  tasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task${task.completed ? ' completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Mark task complete');
    checkbox.addEventListener('change', async () => {
      try {
        await api(`/api/tasks/${task.id}`, {
          method: 'PATCH', body: JSON.stringify({ completed: checkbox.checked })
        });
        await loadTasks();
      } catch (error) { alert(error.message); }
    });

    const title = document.createElement('span');
    title.className = 'task-title';
    title.textContent = task.title;

    const remove = document.createElement('button');
    remove.className = 'delete-btn';
    remove.textContent = 'Delete';
    remove.addEventListener('click', async () => {
      try {
        await api(`/api/tasks/${task.id}`, { method: 'DELETE' });
        await loadTasks();
      } catch (error) { alert(error.message); }
    });

    item.append(checkbox, title, remove);
    list.appendChild(item);
  });
  const done = tasks.filter(t => t.completed).length;
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`;
  completedCount.textContent = `${done} completed`;
  emptyMessage.style.display = tasks.length ? 'none' : 'block';
}

async function loadTasks() {
  try { render(await api('/api/tasks')); }
  catch (error) { alert(`Could not load tasks: ${error.message}`); }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  try {
    await api('/api/tasks', { method: 'POST', body: JSON.stringify({ title }) });
    input.value = '';
    input.focus();
    await loadTasks();
  } catch (error) { alert(error.message); }
});

loadTasks();
