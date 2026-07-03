import "./style.css";
import { createApp } from "./app.js";

// создаём конкретно приложение
const todoApp = createApp();

// новый механизм подписки
todoApp.onChange(function() {
    console.log('Фиксируем ИЗМЕНЕНИЕ!');
    console.log('Перечисляем все списки: ', todoApp.getTodoListsData());
});

// новый список
const fullTestListID = todoApp.createTodoList('Полный тест');

const fullTodoID = todoApp.addTodoToList(fullTestListID, {
    title: "Спроектировать архитектуру",
    definition: "Продумать слои и контракты",
    priority: true,
    dueDate: "2026-12-31",
    notes: "Не забыть про observers",
    completed: false,
});

console.log("Полная задача создана, ID:", fullTodoID);

// Добавим три чекбокса
todoApp.addCheckboxToTodoInList(fullTestListID, fullTodoID, "Выбрать паттерн");
todoApp.addCheckboxToTodoInList(fullTestListID, fullTodoID, "Написать связки");
todoApp.addCheckboxToTodoInList(fullTestListID, fullTodoID, "Проверить крайние случаи");

let fullData = todoApp.getTodoListsData(fullTestListID);
console.log("Данные полной задачи: ", fullData.todos[0]);

const checklist = fullData.todos[0].checklist;
console.log("Количество чекбоксов: ", checklist.length);
console.log("Первый чекбокс: ", checklist[0]);

// Переключим первый чекбокс
const firstCheckboxID = checklist[0].id;
todoApp.toggleCheckboxInTodoList(fullTestListID, fullTodoID, firstCheckboxID);
fullData = todoApp.getTodoListsData(fullTestListID);
console.log("После переключения первого чекбокса, его checked: ", fullData.todos[0].checklist[0].checked);

// Обновим задачу
todoApp.updateTodoInList(fullTestListID, fullTodoID, {
    title: "Архитектура спроектирована!",
    priority: false,
    dueDate: "2027-01-15",
    notes: "Добавлен метод updateTodoInList",
});

fullData = todoApp.getTodoListsData(fullTestListID);
const updatedTodo = fullData.todos[0];
console.log("После обновления:");
console.log(" - title:", updatedTodo.title);
console.log(" - priority:", updatedTodo.priority);
console.log(" - dueDate:", updatedTodo.dueDate); // проверяем библиотеку дат
console.log(" - notes:", updatedTodo.notes);
console.log(" - чекбоксы остались:", updatedTodo.checklist.length);

// статус завершения на месте?
console.log(" - completed:", updatedTodo.completed);

console.log("РАСШИРЕННЫЙ ТЕСТ ЗАВЕРШЁН");