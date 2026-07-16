import { renderActionButton } from './button.js';

import { formatDueDate, tooLate } from "../formatters.js";
import { createMenuManager } from './menuManager.js';
import { showTodoDialog } from './dialog.js';

import emptyTask from '../img/empty_task.svg';
import placeholderImage from '../img/placeholder.png';

import { icons, createIcon } from './icons.js';

export function renderMainContent(main, todoListsData, app) {
    main.innerHTML = "";
    const listsGrid = document.createElement('div');
    listsGrid.id = 'lists-grid';

    const menuManager = createMenuManager();

    if (todoListsData.length === 0) {
        const emptyGrid = renderEmptyListsGrid();
        listsGrid.appendChild(emptyGrid);
        main.appendChild(listsGrid);
        return;
    }

    todoListsData.forEach((list) => {
        const fullListData = app.getTodoListsData(list.id);
        const listElement = renderListElement(fullListData, app, menuManager);
        listsGrid.appendChild(listElement);
    });

    main.appendChild(listsGrid);
}

function renderListElement(todoListData, app, menuManager) {
    const listElement = document.createElement('div');
    listElement.classList.add('list-element');

    const listHeader = document.createElement('div');
    listHeader.classList.add('list-header');

    const listHeaderText = document.createElement('h2');
    listHeaderText.textContent = todoListData.title;

    const editListButton = createIcon(
        icons.editListName, 'Edit list name', 'app-icon edit-list-icon'
    );

    const deleteListButton = createIcon(
        icons.trash, 'Delete list', 'app-icon delete-list-icon'
    );

    const listButtonPanel = document.createElement('div');
    listButtonPanel.classList.add('list-button-panel');

    listButtonPanel.append(editListButton, deleteListButton);

    listHeader.append(listHeaderText, listButtonPanel);

    const addTaskButton = renderPoorAddTaskButton();

    addTaskButton.addEventListener('click', async function () {
        const result = await showTodoDialog(null); // демонстрируем
        if (result) {
            // здесь в идеале видим то, что ввёл пользователь
            app.addTodoToList(todoListData.id, result);
        }
    });

    function getTodoNameFromUser() {
        let input = prompt('Введите название задачи');

        if (input === null || input.trim() === "") {
            alert('Название не может быть пустым!');
        } else {
            try {
                app.addTodoToList(todoListData.id, { title: input });
                console.log('Задача добавлена. Текущие данные:', app.getTodoListsData(todoListData.id));
            } catch (error) {
                alert('Ошибка при добавлении задачи: ' + error.message);
            }
        }
    }

    const tasksContainer = document.createElement('div');
    tasksContainer.classList.add('tasks-container');

    if (todoListData.todos.length > 0) {
        todoListData.todos.forEach(function (todo) {

            function handleToggle() {
                console.log('Клик по чекбоксу! listID:', todoListData.id, 'todoID:', todo.id);
                app.toggleTodoInList(todoListData.id, todo.id);
                console.log('После toggleTodoInList. Новое состояние задачи:',
                    app.getTodoListsData(todoListData.id).todos.find(t => t.id === todo.id)
                );
            }

            function handlePriority() {
                app.updateTodoInList(todoListData.id, todo.id, {
                    priority: !todo.priority
                });
            }

            function handleDelete() {
                app.removeTodoFromList(todoListData.id, todo.id);
            }

            function handleEdit(fields) {
                app.updateTodoInList(todoListData.id, todo.id, fields);
            }

            const todoElement = renderTodoItem(
                todo,
                {
                    onToggle: handleToggle,
                    onPriority: handlePriority,
                    onDelete: handleDelete,
                    onEdit: handleEdit
                },
                menuManager);

            tasksContainer.appendChild(todoElement);
        });
    } else {
        const emptyTask = renderEmptyListItem();
        tasksContainer.appendChild(emptyTask);
    }

    const tasksWrapper = document.createElement('div');
    tasksWrapper.classList.add('tasks-wrapper');
    tasksWrapper.append(addTaskButton, tasksContainer);

    listElement.append(listHeader, tasksWrapper);
    return listElement;
}

// доработать в будущем, пока просто базовая задача
function renderTodoItem(todoData, callbacks, menuManager) {


    const todoBase = document.createElement('div');
    todoBase.classList.add('todo-base');

    const todoItem = document.createElement('div');
    todoItem.classList.add('todo-item');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todoData.completed;

    checkbox.addEventListener('change', callbacks.onToggle);

    const title = document.createElement('span');
    title.textContent = todoData.title;
    title.classList.add('todo-title');

    if (todoData.completed) {
        todoItem.classList.add("completed");
    }

    todoBase.appendChild(title);

    if (todoData.definition || todoData.notes) {
        const definition = document.createElement('div');
        definition.classList.add('todo-definition');

        if (todoData.definition) {
            definition.textContent = todoData.definition;
        }

        if (todoData.notes) {
            const notes = document.createElement('div');
            notes.classList.add('todo-notes');
            notes.textContent = todoData.notes;
            definition.appendChild(notes);
        }

        todoBase.appendChild(definition);
    }

    if (todoData.dueDate) {
        const dateInformation = document.createElement('div');
        dateInformation.classList.add('todo-date-container');

        const calendarIcon = createIcon(
            icons.date, 'Due Date Icon', 'app-icon calendar-icon'
        );

        const dueDateElement = document.createElement('span');
        dueDateElement.classList.add('todo-date');
        dueDateElement.textContent = formatDueDate(todoData.dueDate);

        if (tooLate(todoData.dueDate) && !todoData.completed) {
            dueDateElement.classList.add('too-late');
        }

        dateInformation.append(calendarIcon, dueDateElement);
        todoBase.appendChild(dateInformation);
    }

    const priorityElement = createIcon(
        icons.priority, 'Priority Marker Icon', 'app-icon priority-icon priority-inactive'
    );

    if (todoData.priority) {
        priorityElement.classList.remove('priority-inactive');
        priorityElement.classList.add('priority-active')
    } else {
        priorityElement.classList.add('priority-inactive');
        priorityElement.classList.remove('priority-active')
    }

    priorityElement.addEventListener('click', callbacks.onPriority);

    if (todoData.checklist && todoData.checklist.length > 0) {
        // позже
    }

    const todoMenuElement = createIcon(
        icons.taskMenu, 'Todo Menu Icon', 'app-icon todo-menu-icon'
    );

    const todoMenuPanel = document.createElement('div');
    todoMenuPanel.classList.add('todo-menu-panel');

    const deleteTodoButton = renderPoorUniversalButton('Delete', 'poorest-btn');
    deleteTodoButton.addEventListener('click', function () {
        callbacks.onDelete();
    });

    const editTodoButton = renderPoorUniversalButton('Edit', 'poorest-btn');
    editTodoButton.addEventListener('click', async function() {
        const fields = await showTodoDialog(todoData);

        if (fields) {
            callbacks.onEdit(fields);
        }
    });

    todoMenuPanel.append(deleteTodoButton, editTodoButton);

    todoMenuElement.addEventListener('click', (event) => {
        todoMenuPanel.classList.toggle('visible');
        event.stopPropagation();
        menuManager.toggleMenu(todoMenuPanel);
    });

    todoItem.append(checkbox, todoBase, priorityElement, todoMenuElement, todoMenuPanel);
    return todoItem;
}

// почти одинаковые функции, можно параметрами

function renderEmptyListsGrid() {
    const listsPlaceholder = document.createElement('div');
    listsPlaceholder.classList.add('lists-placeholder');

    const listsPlaceholderImage = new Image();
    listsPlaceholderImage.src = placeholderImage;
    listsPlaceholderImage.id = "lists-placeholder-img";

    const placeholderInfo = document.createElement('div');
    const placeholderText = document.createElement('span');
    placeholderText.textContent = "Списков нет, создайте первый";

    const placeholderButton = renderActionButton('Создать список');
    placeholderButton.classList.add('lists-placeholder-button');

    placeholderInfo.append(placeholderText, placeholderButton);
    listsPlaceholder.append(placeholderInfo, listsPlaceholderImage);

    return listsPlaceholder;
}

function renderEmptyListItem() {
    const tasksPlaceholder = document.createElement('div');
    tasksPlaceholder.classList.add('tasks-placeholder');

    const tasksPlaceholderImage = new Image();
    tasksPlaceholderImage.src = emptyTask;
    tasksPlaceholderImage.classList.add('tasks-placeholder-img');

    const placeholderInfo = document.createElement('div');

    const placeholderText = document.createElement('span');
    placeholderText.classList.add('tasks-placeholder-text');
    placeholderText.textContent = "Задач нет, создайте первую";

    placeholderInfo.append(placeholderText);
    tasksPlaceholder.append(tasksPlaceholderImage, placeholderInfo);

    return tasksPlaceholder;
}

function renderPoorAddTaskButton() {
    const button = document.createElement('div');
    button.classList.add('poor-btn');

    const buttonText = document.createElement('span');
    buttonText.textContent = 'Добавить задачу';

    const buttonIcon = createIcon(
        icons.poorAddIcon, 'Add Task Icon', 'app-icon poor-add-task'
    );

    button.append(buttonIcon, buttonText);

    return button;
}

function renderPoorUniversalButton(text, className) {
    const button = document.createElement('div');

    button.classList.add('poor-btn');
    button.classList.add(className);

    const buttonText = document.createElement('span');
    buttonText.textContent = text;

    button.append(buttonText);

    return button;
}