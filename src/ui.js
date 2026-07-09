import { createSidebarStructure, updateSidebarData } from './sidebar.js';
import { renderMainContent } from './main-content.js';
import { renderActionButton } from './button.js';
import './sidebar.css';
import './main-content.css';

import addIcon from './icons/add_ICON.svg';

export function initUI(app) {
    const appContainer = document.querySelector('#app');

    if (!appContainer) {
        console.error('Не найден элемент для рендера приложения #app');
        return;
    }

    createLayout(appContainer);

    // берём созданный sidebar
    const sidebar = document.querySelector('#sidebar');
    // заполняем
    createSidebarStructure(sidebar, app);
    
    function render() {
        refreshLayout(appContainer, app)
    }

    app.onChange(render);
    render();

}

function createLayout(container) {
    // параметр указывает на элемент, с которым мы работаем
    container.innerHTML = "";

    const sidebar = document.createElement("aside");
    sidebar.id = "sidebar";
    
    const main = document.createElement("main");
    main.id = "main-content";

    container.append(sidebar, main);
}

function refreshLayout(container, app) {
    const sidebar = document.querySelector('#sidebar');
    const main = document.querySelector('#main-content');
    const todoListsData = app.getTodoListsData();

    if (!sidebar || !main) {
        return;
    }

    updateSidebarData(sidebar, todoListsData);
    renderMainContent(main, todoListsData, app);
   
}