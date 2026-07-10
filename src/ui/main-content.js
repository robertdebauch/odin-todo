import { renderActionButton } from './button.js';
import addIcon from '../icons/add_ICON.svg';
import emptyTask from '../img/empty_task.svg';
import placeholderImage from '../img/placeholder.png';

export function renderMainContent(main, todoListsData, app) {
    main.innerHTML = "";
    const listsGrid = document.createElement('div');
    listsGrid.id = 'lists-grid';

    if (todoListsData.length === 0) {
        const emptyGrid = renderEmptyListsGrid();
        listsGrid.appendChild(emptyGrid);
        main.appendChild(listsGrid);
        return;
    }

    todoListsData.forEach((list) => {
        const fullListData = app.getTodoListsData(list.id);
        const listElement = renderListElement(fullListData, app);
        listsGrid.appendChild(listElement);
    });

    main.appendChild(listsGrid);
}

function renderListElement(todoListData, app) {
    const listElement = document.createElement('div');
    listElement.classList.add('list-element');

    const listHeader = document.createElement('div');
    listHeader.classList.add('list-header');

    const listHeaderText = document.createElement('h2');
    listHeaderText.textContent = todoListData.title;

    const editListButton = new Image();
    editListButton.src = addIcon;

    const deleteListButton = new Image();
    deleteListButton.src = addIcon;

    const listButtonPanel = document.createElement('div');
    listButtonPanel.classList.add('list-button-panel');

    listButtonPanel.append(editListButton, deleteListButton);

    listHeader.append(listHeaderText, listButtonPanel);

    const addTaskButton = renderPoorAddTaskButton();

    addTaskButton.addEventListener('click', getTodoNameFromUser)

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

            const todoElement = renderTodoItem(todo, {
                onToggle: handleToggle
            });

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
function renderTodoItem(todoData, callbacks) {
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

    todoItem.append(checkbox, title);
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

    // const placeholderButton = renderActionButton('Добавить задачу');
    // placeholderButton.classList.add('tasks-placeholder-button');

    // placeholderInfo.append(placeholderText, placeholderButton);

    placeholderInfo.append(placeholderText);
    tasksPlaceholder.append(tasksPlaceholderImage, placeholderInfo);

    return tasksPlaceholder;
}

function renderPoorAddTaskButton() {
    const button = document.createElement('div');
    button.classList.add('poor-btn');

    const buttonText = document.createElement('span');
    buttonText.textContent = 'Добавить задачу';

    const buttonIcon = new Image();
    buttonIcon.src = addIcon; // другая иконка

    button.append(buttonIcon, buttonText);

    return button;
}