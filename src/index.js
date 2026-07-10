import "./styles/style.css";
import './styles/buttons.css';
import { createApp } from "./app.js";
import { initUI } from "./ui/ui.js";

// создаём конкретно приложение
const todoApp = createApp();
initUI(todoApp);

// добавляем дефолтный список
(function renderDefaultList(title = 'Мои задачи') {
    if (todoApp.getTodoListsData().length === 0) {
        todoApp.createTodoList(title);
    };
})();

(function renderDefaultList(title = 'Мои задачи') {
    if (todoApp.getTodoListsData().length === 1) {
        todoApp.createTodoList(title);
    };
})();

(function renderDefaultList(title = 'Мои задачи') {
    if (todoApp.getTodoListsData().length === 2) {
        todoApp.createTodoList(title);
    };
})();

(function renderDefaultList(title = 'Мои задачи') {
    if (todoApp.getTodoListsData().length === 3) {
        todoApp.createTodoList(title);
    };
})();

(function renderDefaultList(title = 'Мои задачи') {
    if (todoApp.getTodoListsData().length === 4) {
        todoApp.createTodoList(title);
    };
})();