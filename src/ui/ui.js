import { createSidebarStructure, updateSidebarData } from './sidebar.js';
import { updateMainContent } from './main-content.js';
import '../styles/sidebar.css';
import '../styles/main-content.css';
import '../styles/dialog.css';



export function initUI(app) {
    const appContainer = document.querySelector('#app');

    if (!appContainer) {
        console.error('Не найден элемент для рендера приложения #app');
        return;
    }

    const hiddenLists = {};

    createLayout(appContainer);


    const sidebar = document.querySelector('#sidebar');

    createSidebarStructure(sidebar, app);

    function render() {
        refreshLayout(appContainer, app, hiddenLists)
    }

    app.onChange(render);
    render();

}

function createLayout(container) {

    container.innerHTML = "";

    const sidebar = document.createElement("aside");
    sidebar.id = "sidebar";

    const main = document.createElement("main");
    main.id = "main-content";

    container.append(sidebar, main);
}

function refreshLayout(container, app, hiddenLists) {
    const sidebar = document.querySelector('#sidebar');
    const main = document.querySelector('#main-content');
    const todoListsData = app.getTodoListsData();

    if (!sidebar || !main) {
        return;
    }

    function onUIChange() {
        refreshLayout(container, app, hiddenLists);
    }

    updateSidebarData(sidebar, todoListsData, hiddenLists, onUIChange);

    updateMainContent(main, todoListsData, app, hiddenLists);

}