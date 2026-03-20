// ======================
// 1. 获取 DOM 元素
// ======================
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalSpan = document.getElementById('total');
const completedSpan = document.getElementById('completed');

// ======================
// 2. 初始化任务数据（从 localStorage 读取）
// ======================
let tasks = [];

function loadTasks() {//loadTasks() 的作用是：检查浏览器是否保存过任务，如果有，就把它们从字符串还原成数组，放进 tasks 里；如果没有，就用空数组开始。
  const saved = localStorage.getItem("todoTasks");
  tasks = saved ? JSON.parse(saved) : [];
}

// ======================
// 3. 保存任务到 localStorage
// 把当前的 tasks 数组，先转换成字符串，再存进浏览器的 localStorage 中，键名为 "todoTasks"。
function saveTasks() {//function saveTasks() { ... }作用是把当前的 tasks 数组存到本地存储里
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// ======================
// 4. 渲染任务列表到页面
// ======================
function renderList() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => updateTask(index));

    const span = document.createElement('span');
    span.className = 'task-text';
    if (task.done) {
      span.classList.add('completed');
    }
    span.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '删除';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateStats();
}

// ======================
// 5. 更新任务状态（完成/未完成）
// ======================
function updateTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderList();
}

// ======================
// 6. 删除任务
// ======================
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderList();
}

// ======================
// 7. 添加新任务
// ======================
function addNewTask() {
  const text = taskInput.value.trim();
  if (text === '') return;

  tasks.push({ text, done: false });
  saveTasks();
  renderList();
  taskInput.value = '';
  taskInput.focus();
}

// ======================
// 8. 更新统计信息
// ======================
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.done).length;
  totalSpan.textContent = total;
  completedSpan.textContent = completed;
}

// ======================
// 9. 事件绑定
// ======================
addBtn.addEventListener('click', addNewTask);

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addNewTask();
  }
});

// ======================
// 10. 页面加载时初始化
// ======================
loadTasks();
renderList();