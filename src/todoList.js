import { createToDoItem } from "./todo.js";

export function createToDoList(initialTitle) {
    const todos = [];
    const listeners = [];

    const id = crypto.randomUUID();
    let currentTitle = initialTitle;

    function notify() {
        listeners.forEach(function (listenerFunction) {
            listenerFunction();
        });
    }

    const todoTargetFinder = (todo, todoID) => todo.id === todoID;

    return {
        id,

        getTitle() {
            return currentTitle;
        },

        updateTitle(newTitle) {
            if (newTitle && newTitle.trim() !== "") {
                currentTitle = newTitle.trim();
                notify();
            }
        },

        addTodo(fields) {
            const newTodo = createToDoItem(fields); // работает по всем полям
            todos.push(newTodo);
            notify();
            return newTodo.id;
        },

        removeTodo(todoID) {
            const index = todos.findIndex(item => todoTargetFinder(item, todoID));

            if (index !== -1) {
                todos.splice(index, 1); // простое удаление
                notify();
            }
        },

        toggleTodo(todoID) {
            const foundTodo = todos.find(item => todoTargetFinder(item, todoID));

            if (foundTodo) {
                foundTodo.toggleTodoStatus();
                notify();
            }
        },

        updateTodo(todoID, newFields) {
            const foundTodo = todos.find(item => todoTargetFinder(item, todoID));
            if (foundTodo) {
                foundTodo.updateTodo(newFields);
                notify();
            }
        },

        addCheckboxToTodo(todoID, text) {
            const foundTodo = todos.find(item => todoTargetFinder(item, todoID));

            if (foundTodo) {
                foundTodo.addCheckbox(text);
                notify();
            }
        },

        removeCheckboxFromTodo(todoID, checkboxID) {
            const foundTodo = todos.find(item => todoTargetFinder(item, todoID));

            if (foundTodo) {
                foundTodo.removeCheckbox(checkboxID);
                notify();
            }
        },

        toggleCheckboxInTodo(todoID, checkboxID) {
            const foundTodo = todos.find(item => todoTargetFinder(item, todoID));
            if (foundTodo) {
                foundTodo.toggleSpecificCheckbox(checkboxID);
                notify();
            }
        },

        // решил не выдавать ничего наружу
        // getTodos() {
        //     return [...todos];
        // },

        getTodoListData() {
            return {
                id,
                title: currentTitle,
                todos: todos.map(todo => todo.getTodoData()),
            }
        },

        onChange(listenerFunction) {
            listeners.push(listenerFunction);
        }

    };
}