import { renderActionButton } from './button.js';
import addIcon from './icons/add_ICON.svg';
import placeholderImage from './img/placeholder.png';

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

    const listHeader = document.createElement('h2');
    listHeader.textContent = todoListData.title;

    const addTaskButton = renderPoorAddTaskButton();

    const tasksContainer = document.createElement('div');
    tasksContainer.classList.add('tasks-container');

    listElement.append(listHeader, tasksContainer, addTaskButton);


    if (todoListData.todos.length === 0) {
        const emptyElement = renderEmptyListItem();
        tasksContainer.appendChild(emptyElement);
    }

    listElement.append(listHeader, tasksContainer, addTaskButton);
    return listElement;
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
    listsPlaceholder.append(listsPlaceholderImage, placeholderInfo);

    return listsPlaceholder;
}

function renderEmptyListItem() {
    const tasksPlaceholder = document.createElement('div');
    tasksPlaceholder.classList.add('tasks-placeholder');

    const tasksPlaceholderImage = new Image();
    tasksPlaceholderImage.src = placeholderImage;
    tasksPlaceholderImage.classList.add('tasks-placeholder-img');

    const placeholderInfo = document.createElement('div');
    const placeholderText = document.createElement('span');
    placeholderText.textContent = "Задач нет, создайте первую";

    const placeholderButton = renderActionButton('Добавить задачу');
    placeholderButton.classList.add('tasks-placeholder-button');

    placeholderInfo.append(placeholderText, placeholderButton);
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