document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const filters = document.querySelectorAll('.filter-btn');
    const tasksRemaining = document.getElementById('tasksRemaining');
    const clearCompletedBtn = document.getElementById('clearCompleted');
    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';
    
    // Render tasks based on current filter
    function renderTasks() {
        taskList.innerHTML = '';
        
        const filteredTasks = tasks.filter(task => {
            if (currentFilter === 'active') return !task.completed;
            if (currentFilter === 'completed') return task.completed;
            return true;
        });
        
        filteredTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
                <button class="delete-btn">×</button>
            `;
            taskList.appendChild(li);
            
            // Add event listeners to the new elements
            const checkbox = li.querySelector('.task-checkbox');
            const deleteBtn = li.querySelector('.delete-btn');
            
            checkbox.addEventListener('change', () => toggleTask(index));
            deleteBtn.addEventListener('click', () => deleteTask(index));
        });
        
        updateStats();
    }
    
    // Add a new task
    function addTask() {
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            taskInput.value = '';
            saveTasks();
            renderTasks();
        }
    }
    
    // Toggle task completion status
    function toggleTask(index) {
        // Find the actual index in the original tasks array
        const filteredTasks = getFilteredTasks();
        const task = filteredTasks[index];
        const actualIndex = tasks.findIndex(t => t.text === task.text && t.completed === task.completed);
        
        tasks[actualIndex].completed = !tasks[actualIndex].completed;
        saveTasks();
        renderTasks();
    }
    
    // Delete a task
    function deleteTask(index) {
        // Find the actual index in the original tasks array
        const filteredTasks = getFilteredTasks();
        const task = filteredTasks[index];
        const actualIndex = tasks.findIndex(t => t.text === task.text && t.completed === task.completed);
        
        tasks.splice(actualIndex, 1);
        saveTasks();
        renderTasks();
    }
    
    // Get filtered tasks based on current filter
    function getFilteredTasks() {
        return tasks.filter(task => {
            if (currentFilter === 'active') return !task.completed;
            if (currentFilter === 'completed') return task.completed;
            return true;
        });
    }
    
    // Update task statistics
    function updateStats() {
        const activeTasks = tasks.filter(task => !task.completed).length;
        tasksRemaining.textContent = `${activeTasks} task${activeTasks !== 1 ? 's' : ''} remaining`;
    }
    
    // Clear completed tasks
    function clearCompleted() {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks();
    }
    
    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Event listeners
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addTask();
    });
    
    filters.forEach(filter => {
        filter.addEventListener('click', () => {
            filters.forEach(btn => btn.classList.remove('active'));
            filter.classList.add('active');
            currentFilter = filter.dataset.filter;
            renderTasks();
        });
    });
    
    clearCompletedBtn.addEventListener('click', clearCompleted);
    
    // Initial render
    renderTasks();
});