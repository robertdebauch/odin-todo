import "./styles/style.css";
import './styles/buttons.css';
import { createApp } from "./app.js";
import { initUI } from "./ui/ui.js";

// создаём конкретно приложение
const todoApp = createApp();
initUI(todoApp);

// добавляем дефолтный список
function captureDefaultListID(title = 'Мои задачи') {
    const lists = todoApp.getTodoListsData();
    
    if (lists.length === 0) {
        return todoApp.createTodoList(title);
    } else {
        return lists[0].id;
    }
};

const defaultListID = captureDefaultListID();

todoApp.addTodoToList(defaultListID, {
    title: "Полное название задачи",
    definition: "Подробное описание задачи. Такое, чтобы было несколько строк",
    priority: true,
    dueDate: '2026-07-12',
    notes: "Дополнительные пометки по задаче. Но надо ли?",
    checklist: [],
});


// второй список для теста
const secondListID = todoApp.createTodoList('Тестовый список для разных состояний');

todoApp.addTodoToList(
    secondListID, {
        title: 'Задача без описания, но с датой',
        definition: "",
        priority: false,
        dueDate: '2026-07-15',
        notes: "",
        checklist: [],
    }
);

todoApp.addTodoToList(
    secondListID, {
        title: 'Задача без даты, но с описанием',
        definition: "Подробное описание того, что нужно сделать",
        priority: true,
        dueDate: null,
        notes: "",
        checklist: [],
    }
);

todoApp.addTodoToList(
    secondListID, {
        title: 'Ни даты, ни описания',
        definition: "",
        priority: false,
        dueDate: null,
        notes: "",
        checklist: [],
    }
);

