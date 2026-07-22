import { createButton } from './button.js';
import appLogo from '../todo_app_logo.svg';
import { icons, createIcon } from './icons.js';
import { showTodoDialog, showListDialog } from './dialog.js';

export function createSidebarStructure(sidebar, app, onUIChange) {
    sidebar.innerHTML = "";

    const header = document.createElement('div');
    header.id = "header";

    const logo = new Image();
    logo.src = appLogo;
    logo.id = "logo";
    header.append(logo);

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
    addTaskButton.id = 'add-todo-meta-btn';

    const panel = document.createElement('div');
    panel.id = "panel";

    const listsHeader = document.createElement('div');
    listsHeader.classList.add('lists-header');

    const listsHeading = document.createElement('span');
    listsHeading.textContent = 'Your to-do lists';
    listsHeading.classList.add('lists-heading');

    const listsContainer = document.createElement('div');
    listsContainer.id = "lists";

    const listsBody = document.createElement('div');
    listsBody.id = "lists-body";

    listsHeader.append(listsHeading);
    listsBody.append(listsHeader, listsContainer);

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

export function updateSidebarData(sidebar, todoListsData, hiddenLists, onUIChange) {
    const listsContainer = sidebar.querySelector("#lists");
    if (!listsContainer) {
        return;
    }

    const metaButton = document.getElementById('add-todo-meta-btn');
    if (metaButton) {
        if (todoListsData.length === 0) {
            metaButton.disabled = true;
            metaButton.classList.add('btn-disabled');
        } else {
            metaButton.disabled = false;
            metaButton.classList.remove('btn-disabled');
        }
    }

    listsContainer.innerHTML = '';

    const listsToRender = todoListsData.slice().reverse();
    listsToRender.forEach(function (list) {
        const listElement = renderListItem(list, hiddenLists, onUIChange);
        listsContainer.appendChild(listElement);
    });
}


function renderListItem(list, hiddenLists, onUIChange) {
    const listElement = document.createElement('div');
    listElement.classList.add('list-item');

    const isHidden = hiddenLists[list.id] === true;

    const eyeButton = createButton({
        text: null,
        icon: createIcon(
            isHidden ? icons.hideList : icons.showList,
            isHidden ? 'Show list' : 'Hide list',
            'app-icon list-visibility-icon'
        ),
        classes: [],
        onClick: function () {
            if (isHidden) {
                delete hiddenLists[list.id];
            } else {
                hiddenLists[list.id] = true;
            }
            onUIChange();
        }
    });

    const listTitle = document.createElement('div');
    listTitle.textContent = `${list.title} (${list.taskCount})`

    listElement.append(eyeButton, listTitle);
    return listElement;
}