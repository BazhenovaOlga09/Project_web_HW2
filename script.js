const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const filterRadios = document.querySelectorAll('input[name="filter"]');

let tasks = [];

function updateTaskCount() {
    const incompleteTaskCount = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `Осталось задач: ${incompleteTaskCount}`;
}

function renderTaskList(filter) {
    taskList.innerHTML = '';

    let filteredTasks;
    switch (filter) {
        case 'completed':
            filteredTasks = tasks.filter(task => task.completed);
            break;
        case 'incomplete':
            filteredTasks = tasks.filter(task => !task.completed);
            break;
        default:
            filteredTasks = tasks;
    }

    filteredTasks.forEach(task => {
        const listItem = document.createElement('li');
        listItem.className = 'task-item';

        
        listItem.style.opacity = 0;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        checkbox.addEventListener('change', () => {
            const isChecked = checkbox.checked;
            checkbox.disabled = true;
            task.deleteButton.disabled = true;

            const spinner = document.createElement('span');
            spinner.className = 'spinner';

            checkbox.parentNode.replaceChild(spinner, checkbox);

            const delay = 2000 + Math.random() * 3000;

            setTimeout(() => {
                spinner.parentNode.replaceChild(checkbox, spinner);
                checkbox.disabled = false;

                task.completed = isChecked;
                listItem.classList.toggle('completed', isChecked);

                task.deleteButton.disabled = false;

                updateTaskCount();
            }, delay);
        });

        checkbox.checked = task.completed;

        if (task.completed) {
            listItem.classList.add('completed');
        }

        const taskText = document.createElement('span');
        taskText.textContent = task.name;

        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = '🗑️';
        deleteButton.className = 'delete-button';

        task.deleteButton = deleteButton;

        deleteButton.addEventListener('click', () => {
            checkbox.disabled = true;
            deleteButton.disabled = true;

            
            deleteButton.innerHTML = '<span class="spinner"></span>';

        
            const delay = 2000 + Math.random() * 3000;

            setTimeout(() => {
            
                listItem.classList.add('hidden');

            
                listItem.addEventListener('transitionend', () => {
                    tasks = tasks.filter(t => t.id !== task.id);
                    renderTaskList(document.querySelector('input[name="filter"]:checked').value);
                    updateTaskCount();
                }, { once: true });
            }, delay);
        });
        listItem.appendChild(checkbox);
        listItem.appendChild(taskText);
        listItem.appendChild(deleteButton);

        if (task.completed) {
            listItem.classList.add('completed');
        }

        taskList.appendChild(listItem);

        
        requestAnimationFrame(() => {
            listItem.style.transition = 'opacity 0.5s ease, height 0.5s ease, margin 0.5s ease, padding 0.5s ease';
            listItem.style.opacity = 1;
        });
    });
}

function addTask() {
    const taskName = taskInput.value.trim();

    if (!taskName) return;

    taskInput.disabled = true;
    addButton.disabled = true;
    addButton.innerHTML = '<span class="spinner"></span>';

    const delay = 2000 + Math.random() * 3000;

    setTimeout(() => {
        const newTask = {
            id: Date.now(),
            name: taskName,
            completed: false
        };

        tasks.push(newTask);
        taskInput.value = '';

        taskInput.disabled = false;
        addButton.disabled = false;
        addButton.innerHTML = '+';

        renderTaskList(document.querySelector('input[name="filter"]:checked').value);
        updateTaskCount();
    }, delay);
}

addButton.addEventListener('click', addTask);

taskInput.addEventListener('input', () => {
    addButton.disabled = !taskInput.value.trim();
});

filterRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        renderTaskList(radio.value);
    });
});