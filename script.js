document.addEventListener('DOMContentLoaded', () => {
    const taskList = document.getElementById('task-list');
    const taskForm = document.getElementById('task-form');
    const taskModal = document.getElementById('task-modal');
    const addTaskBtn = document.getElementById('add-task-btn');
    const closeModalBtn = document.getElementById('close-modal');
    const emptyState = document.getElementById('empty-state');
    const progressPercent = document.getElementById('progress-percent');
    const progressBar = document.getElementById('progress-bar');
    const remainingCount = document.getElementById('remaining-count');
    const doneCount = document.getElementById('done-count');
    const greetingText = document.getElementById('greeting-text');
    const taskSummary = document.getElementById('task-summary');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const countAll = document.getElementById('count-all');
    const countActive = document.getElementById('count-active');
    const countCompleted = document.getElementById('count-completed');

    let tasks = JSON.parse(localStorage.getItem('taskly_tasks')) || [];
    let currentFilter = 'all';

    updateGreeting();
    renderTasks();
    updateStats();

    addTaskBtn.addEventListener('click', () => {
        taskModal.classList.add('active');
        document.getElementById('task-title').focus();
    });

    closeModalBtn.addEventListener('click', () => {
        taskModal.classList.remove('active');
        taskForm.reset();
    });

    window.addEventListener('click', (e) => {
        if (e.target === taskModal) {
            taskModal.classList.remove('active');
            taskForm.reset();
        }
    });

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('task-title').value.trim();
        const date = document.getElementById('task-date').value;
        const priority = document.getElementById('task-priority').value;
        const category = document.getElementById('task-category').value;

        if (title) {
            const newTask = {
                id: Date.now().toString(),
                title,
                date,
                priority,
                category,
                completed: false,
                createdAt: new Date().toISOString()
            };
            tasks.unshift(newTask);
            saveTasks();
            renderTasks();
            updateStats();
            taskModal.classList.remove('active');
            taskForm.reset();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    function saveTasks() {
        localStorage.setItem('taskly_tasks', JSON.stringify(tasks));
    }

    function updateGreeting() {
        const hour = new Date().getHours();
        let greeting = "Good morning!";
        if (hour >= 12 && hour < 17) greeting = "Good afternoon!";
        if (hour >= 17) greeting = "Good evening!";
        greetingText.textContent = \\ Ready to be productive?\;
    }

    function updateStats() {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        progressPercent.textContent = \\%\;
        progressBar.style.width = \\%\;
        remainingCount.textContent = \\ remaining\;
        doneCount.textContent = \\ done\;
        countAll.textContent = total;
        countActive.textContent = active;
        countCompleted.textContent = completed;
        taskSummary.textContent = total === 1 ? 'You have 1 task waiting for you today.' : \You have \ tasks waiting for you today.\;
    }

    function renderTasks() {
        const currentCards = document.querySelectorAll('.task-card');
        currentCards.forEach(el => el.remove());

        const filteredTasks = tasks.filter(task => {
            if (currentFilter === 'active') return !task.completed;
            if (currentFilter === 'completed') return task.completed;
            return true;
        });

        if (filteredTasks.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            filteredTasks.forEach((task, index) => {
                taskList.appendChild(createTaskElement(task, index));
            });
        }
    }

    function createTaskElement(task, index) {
        const card = document.createElement('div');
        card.className = \	ask-card \\;
        card.setAttribute('draggable', 'true');
        card.dataset.id = task.id;

        let dateHtml = '';
        if (task.date) {
            const dateObj = new Date(task.date);
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(today.getDate() + 1);
            let dateLabel = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            if (dateObj.toDateString() === today.toDateString()) dateLabel = 'Today';
            if (dateObj.toDateString() === tomorrow.toDateString()) dateLabel = 'Tomorrow';
            dateHtml = \
                <div class="meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    <span>\</span>
                </div>\;
        }

        card.innerHTML = \
            <div class="task-checkbox \">
                \
            </div>
            <div class="task-content">
                <div class="task-header">
                    <h3 class="task-title">\</h3>
                    <button class="delete-btn">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
                <div class="task-meta">
                    <div class="meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                        <span>\</span>
                    </div>
                    \
                    <span class="tag tag-priority-\">\</span>
                </div>
            </div>\;

        card.querySelector('.task-checkbox').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleTask(task.id);
        });

        card.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        });

        addDragAndDropListeners(card);
        return card;
    }

    function toggleTask(id) {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveTasks();
        renderTasks();
        updateStats();
    }

    function deleteTask(id) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        updateStats();
    }

    let dragSrcEl = null;

    function addDragAndDropListeners(el) {
        el.addEventListener('dragstart', handleDragStart);
        el.addEventListener('dragover', handleDragOver);
        el.addEventListener('dragenter', handleDragEnter);
        el.addEventListener('dragleave', handleDragLeave);
        el.addEventListener('drop', handleDrop);
        el.addEventListener('dragend', handleDragEnd);
    }

    function handleDragStart(e) {
        this.classList.add('dragging');
        dragSrcEl = this;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', this.dataset.id);
    }

    function handleDragOver(e) {
        if (e.preventDefault) e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    function handleDragEnter(e) { this.classList.add('over'); }
    function handleDragLeave(e) { this.classList.remove('over'); }

    function handleDrop(e) {
        if (e.stopPropagation) e.stopPropagation();
        if (dragSrcEl !== this) {
            const dragId = dragSrcEl.dataset.id;
            const dropId = this.dataset.id;
            const dragIndex = tasks.findIndex(t => t.id === dragId);
            const dropIndex = tasks.findIndex(t => t.id === dropId);
            const [movedTask] = tasks.splice(dragIndex, 1);
            tasks.splice(dropIndex, 0, movedTask);
            saveTasks();
            renderTasks();
            updateStats();
        }
        return false;
    }

    function handleDragEnd(e) {
        this.classList.remove('dragging');
        document.querySelectorAll('.task-card').forEach(card => card.classList.remove('over'));
    }
});
