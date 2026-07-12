import { renderActionButton } from './button.js';
import appLogo from '../todo_app_logo.svg';
import { icons, createIcon } from './icons.js';

export function createSidebarStructure(sidebar, app) {
    sidebar.innerHTML = "";

    const header = document.createElement('div');
    header.id = "header";

    const logo = new Image();
    logo.src = appLogo;
    logo.id = "logo";
    header.append(logo);

    // после header

    const addTaskButton = renderActionButton('Добавить задачу');

    // панель со списками
    const panel = document.createElement('div');
    panel.id = "panel";

    // заголовок раздела списков
    const listsHeader = document.createElement('div');
    listsHeader.classList.add('lists-header');

    const listsHeading = document.createElement('span');
    listsHeading.textContent = 'Your to-do lists';
    listsHeading.classList.add('lists-heading');

    // dynamo-контейнер
    const listsContainer = document.createElement('div');
    listsContainer.id = "lists";

    const listsBody = document.createElement('div');
    listsBody.id = "lists-body";

    const collapseButton = createIcon(
        icons.collapseLists, 'Collapse lists', 'app-icon collapse-lists-icon'
    );

    listsHeader.append(listsHeading, collapseButton);
    listsBody.append(listsHeader, listsContainer);

    // добавляем список кнопкой
    const addListButton = renderAddListButton();
    // обрабатываем события
    addListButton.addEventListener('click', function () {
        const title = prompt('Название списка: ');
        if (title && title.trim() !== '') {
            app.createTodoList(title.trim());
        } else {
            // temp
            alert('Такого названия быть не может!');
        }
    });

    panel.append(listsBody, addListButton);

    sidebar.append(header, addTaskButton, panel);
}

export function updateSidebarData(sidebar, todoListsData) {
    const listsContainer = sidebar.querySelector("#lists");
    if (!listsContainer) {
        return;
    }

    // очистка
    listsContainer.innerHTML = '';

    // наполнение
    todoListsData.forEach((list) => {
        const listItem = renderListItem(list.title);

        // пока без событий
        listsContainer.appendChild(listItem);
    });
}

function renderAddListButton() {
    const button = document.createElement('div');
    button.classList.add('poor-btn');

    const buttonText = document.createElement('span');
    buttonText.textContent = 'Добавить список';

    const buttonIcon = createIcon(
        icons.poorAddIcon, 'Add List Icon', 'app-icon poor-add-list'
    );

    button.append(buttonIcon, buttonText);

    return button;
}

function renderListItem(title) {
    const list = document.createElement('div');
    list.classList.add('list-item');
    const checkIcon = createIcon(
        icons.listCheckboxEmpty, 'Empty Checklist Icon', 'app-icon check-list-icon'
    );

    // здесь надо как-то интегрировать unchecked и checked 

    const listTitle = document.createElement('div');

    // createTodoList(title); забыл как!
    listTitle.textContent = title;

    list.append(checkIcon, listTitle);
    return list;
}