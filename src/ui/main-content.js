import { createButton } from './button.js';

import { formatDueDate, tooLate } from "../formatters.js";
import { createMenuManager } from './menuManager.js';
import { showTodoDialog, showListDialog } from './dialog.js';


import emptyTask from '../img/empty_task.svg';
import placeholderImage from '../img/placeholder.png';

import { icons, createIcon } from './icons.js';


export function updateMainContent(main, todoListsData, app, hiddenLists) {
    main.innerHTML = '';
    const menuManager = createMenuManager();

    if (todoListsData.length === 0) {
        const emptyGrid = renderEmptyListsGrid(app);
        main.appendChild(emptyGrid);
        return;
    }

    const visibleLists = todoListsData.filter(function (list) {
        return !hiddenLists[list.id];
    });

    if (visibleLists.length === 0) {
        const hiddenMessage = document.createElement('div');
        hiddenMessage.classList.add('empty-state');
        hiddenMessage.textContent = 'All lists are hidden';
        main.appendChild(hiddenMessage);
        return;
    }

    const listsGrid = document.createElement('div');
    listsGrid.id = 'lists-grid';
    const listsToRender = visibleLists.slice().reverse();
    listsToRender.forEach(function (list) {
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

    const editListButton = createButton({
        text: null,
        icon: createIcon(icons.editListName, 'Edit list name', 'app-icon edit-list-icon'),
        classes: [],
        onClick: function () {
            const newTitle = prompt('Введите новое название списка:', todoListData.title);
            if (newTitle && newTitle.trim() !== '') {
                app.updateTodoListTitle(todoListData.id, newTitle.trim());
            }
        }
    });

    const deleteListButton = createButton({
        text: null,
        icon: createIcon(icons.trash, 'Delete list', 'app-icon delete-list-icon'),
        classes: [],
        onClick: function () {
            if (confirm('Удалить список и все задачи в нём?')) {
                app.removeTodoList(todoListData.id);
            }
        }
    });

    const listButtonPanel = document.createElement('div');
    listButtonPanel.classList.add('list-button-panel');

    listButtonPanel.append(editListButton, deleteListButton);

    listHeader.append(listHeaderText, listButtonPanel);

    const addTaskButton = createButton({
        text: 'Add New Todo',
        icon: createIcon(icons.poorAddIcon, 'Add New Todo', 'app-icon poor-add-task'),
        classes: ['poor-btn'],
        onClick: async function () {
            const result = await showTodoDialog(null);

            if (result && result.fields && result.fields.title) {
                app.addTodoToList(todoListData.id, result.fields);
            }
        }
    });

    const tasksContainer = document.createElement('div');
    tasksContainer.classList.add('tasks-container');

    if (todoListData.todos.length > 0) {

        const sortedTodos = todoListData.todos.slice().sort(function (a, b) {
            if (a.completed === b.completed) {
                return 0;
            } else if (a.completed) {
                return 1;
            } else {
                return -1;
            }
        });

        sortedTodos.forEach(function (todo) {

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

            function handleEdit(fields, listId) {
                if (listId !== todoListData.id) {
                    
                    app.removeTodoFromList(todoListData.id, todo.id);
                    app.addTodoToList(listId, fields);
                } else {
                   
                    app.updateTodoInList(todoListData.id, todo.id, fields);
                }
            }

            function handleChecklistToggle(checkboxID) {
                app.toggleCheckboxInTodoList(todoListData.id, todo.id, checkboxID);
            }

            function handleAddChecklistItem(text) {
                app.addCheckboxToTodoInList(todoListData.id, todo.id, text);
            }

            const todoElement = renderTodoItem(
                todo,
                {
                    onToggle: handleToggle,
                    onPriority: handlePriority,
                    onDelete: handleDelete,
                    onEdit: handleEdit,
                    onChecklistToggle: handleChecklistToggle,
                    onAddChecklistItem: handleAddChecklistItem,
                    currentListId: todoListData.id
                },
                menuManager, app);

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


function renderTodoItem(todoData, callbacks, menuManager, app) {


    const todoBase = document.createElement('div');
    todoBase.classList.add('todo-base');

    const todoItem = document.createElement('div');
    todoItem.classList.add('todo-item');

    const checkboxButton = createButton({
        text: null,
        icon: createIcon(
            todoData.completed ? icons.taskCheckboxFilled : icons.taskCheckboxEmpty,
            'Task checkbox',
            'app-icon task-checkbox-icon'
        ),
        classes: ['task-checkbox-btn'],
        onClick: callbacks.onToggle
    });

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

    const priorityElement = createButton({
        text: null,
        icon: createIcon(icons.priority, 'Priority Marker Icon', 'app-icon priority-icon'),
        classes: [],
        
    });

    if (todoData.priority) {
        priorityElement.classList.remove('priority-inactive');
        priorityElement.classList.add('priority-active')
    } else {
        priorityElement.classList.add('priority-inactive');
        priorityElement.classList.remove('priority-active')
    }

    priorityElement.addEventListener('click', callbacks.onPriority);


    if (todoData.checklist && todoData.checklist.length > 0) {
        const checklistContainer = document.createElement('div');
        checklistContainer.classList.add('checklist-container');

        todoData.checklist.forEach(function (checklistItem) {
            const itemRow = document.createElement('div');
            itemRow.classList.add('checklist-item');

            if (checklistItem.checked) {
                itemRow.classList.add('completed');
            }

            const checkboxButton = createButton({
                text: null,
                icon: createIcon(
                    checklistItem.checked ? icons.taskCheckboxFilled : icons.taskCheckboxEmpty,
                    'Checklist item',
                    'app-icon checklist-checkbox-icon',
                ),
                classes: ['checklist-checkbox-btn'],
                onClick: function () {
                    callbacks.onChecklistToggle(checklistItem.id);
                }
            });

            const subTodoText = document.createElement('span');
            subTodoText.classList.add('checklist-text');
            subTodoText.textContent = checklistItem.text;

            itemRow.append(checkboxButton, subTodoText);
            checklistContainer.appendChild(itemRow);
        });

        todoBase.appendChild(checklistContainer);
    }

    const todoMenuElement = createButton({
        text: null,
        icon: createIcon(icons.taskMenu, 'Todo Menu Icon', 'app-icon todo-menu-icon'),
        classes: [],
        
    });

    const todoMenuPanel = document.createElement('div');
    todoMenuPanel.classList.add('todo-menu-panel');


    const deleteTodoButton = createButton({
        text: 'Delete',
        icon: null,
        classes: ['poorest-btn'],
        onClick: callbacks.onDelete
    });

    const editTodoButton = createButton({
        text: 'Edit',
        icon: null,
        classes: ['poorest-btn'],
        onClick: async function () {
            const lists = app.getTodoListsData(); 
            const result = await showTodoDialog(todoData, {
                availableLists: lists,
                currentListId: callbacks.currentListId 
            });
            if (result && result.fields) {
                const { fields, listId } = result;
                callbacks.onEdit(fields, listId);
            }
        }
    });

    todoMenuPanel.append(deleteTodoButton, editTodoButton);

    todoMenuElement.addEventListener('click', (event) => {
        todoMenuPanel.classList.toggle('visible');
        event.stopPropagation();
        menuManager.toggleMenu(todoMenuPanel);
    });

    todoItem.append(checkboxButton, todoBase, priorityElement, todoMenuElement, todoMenuPanel);
    return todoItem;
}



function renderEmptyListsGrid(app) {
    const listsPlaceholder = document.createElement('div');
    listsPlaceholder.classList.add('lists-placeholder');

    const listsPlaceholderImage = new Image();
    listsPlaceholderImage.src = placeholderImage;
    listsPlaceholderImage.id = "lists-placeholder-img";

    const placeholderInfo = document.createElement('div');
    const placeholderText = document.createElement('span');
    placeholderText.textContent = "There are no lists, create the first one";

    const placeholderButton = createButton({
        text: 'Create New List',
        icon: createIcon(icons.addIcon, 'Add New Todo', 'app-icon add-todo-icon'),
        classes: ['action-btn'],
        onClick: async function () {
            const newTitle = await showListDialog('');
            if (newTitle) {
                app.createTodoList(newTitle);
            }
        }
    });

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
    placeholderText.textContent = "There are no tasks, create the first one";

    placeholderInfo.append(placeholderText);
    tasksPlaceholder.append(tasksPlaceholderImage, placeholderInfo);

    return tasksPlaceholder;
}

