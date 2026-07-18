import { createButton } from './button.js';
import appLogo from '../todo_app_logo.svg';
import { icons, createIcon } from './icons.js';
import { showTodoDialog, showListDialog } from './dialog.js';

export function createSidebarStructure(sidebar, app) {
    sidebar.innerHTML = "";

    const header = document.createElement('div');
    header.id = "header";

    const logo = new Image();
    logo.src = appLogo;
    logo.id = "logo";
    header.append(logo);

    // после header

    // а тут нужно ПО ДРУГОМУ, с выбором списка вообще-то. это требует изменения dialog.js
    const addTaskButton = createButton({
        text: 'Add New Todo',
        icon: createIcon(icons.addIcon, 'Add New Todo', 'app-icon add-todo-icon'),
        classes: ['action-btn'],
        onClick: async function () {
            const lists = app.getTodoListsData();
            const result = await showTodoDialog(null, { availableLists: lists });
            if (result) {
                const { fields, listId } = result;
                app.addTodoToList(listId, fields);
            }
        }
    });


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

    const collapseButton = createButton({
        text: null,
        icon: createIcon(icons.collapseLists, 'Collapse lists', 'app-icon collapse-lists-icon'),
        classes: [],

        // onClick: 
    });

    listsHeader.append(listsHeading, collapseButton);
    listsBody.append(listsHeader, listsContainer);

    // тут бы промпт заменить на что-то приятное
    const addListButton = createButton({
        text: 'Add New List',
        icon: createIcon(icons.poorAddIcon, 'Add List Icon', 'app-icon poor-add-list'),
        classes: ['poor-btn'],
        onClick: async function () {
            const newTitle = await showListDialog('');

            if (newTitle) {
                app.createTodoList(newTitle);
            }
        },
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


function renderListItem(title) {
    const list = document.createElement('div');
    list.classList.add('list-item');

    const checkIcon = createButton({
        text: null,
        icon: createIcon(icons.listCheckboxEmpty, 'Empty Checklist Icon', 'app-icon check-list-icon'),
        classes: [],
        // onClick: 
    });

    // здесь надо как-то интегрировать unchecked и checked 

    const listTitle = document.createElement('div');

    // createTodoList(title); забыл как!
    listTitle.textContent = title;

    list.append(checkIcon, listTitle);
    return list;
}