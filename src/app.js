import { createToDoList } from "./core/todoList.js";

export function createApp() {
    const todoLists = [];
    const listeners = [];

    function notify() {
        listeners.forEach(function (listenerFunction) {
            listenerFunction();
        });
    }

    function findTodoListByID(todoListID) {
        return todoLists.find(function (todoList) {
            return todoList.id === todoListID;
        }) || null; 
    }

    return {

        createTodoList(title) {

            if (!title || title.trim() === "") {
                return null;
            }

            const newTodoList = createToDoList(title);

            newTodoList.onChange(notify);
            todoLists.push(newTodoList);
            notify();
            return newTodoList.id;

        },

        removeTodoList(todoListID) {
            const index = todoLists.findIndex(function (todoList) {
                return todoList.id === todoListID;
            });

            if (index !== -1) {
                todoLists.splice(index, 1);
                notify();
            }
        },

        addTodoToList(todoListID, todoFields) {
            const todoList = findTodoListByID(todoListID);

            if (todoList) {
                const todoID = todoList.addTodo(todoFields);
                
                return todoID;
            }
            return null;
        },

        removeTodoFromList(todoListID, todoID) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.removeTodo(todoID);
              
            }
        },

        toggleTodoInList(todoListID, todoID) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.toggleTodo(todoID);
                
            }
        },

        updateTodoInList(todoListID, todoID, newFields) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.updateTodo(todoID, newFields);
                
            }
        },

        updateTodoListTitle(todoListID, newTitle) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.updateTitle(newTitle);
            }
        },

        addCheckboxToTodoInList(todoListID, todoID, text) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.addCheckboxToTodo(todoID, text);
            }
        },

        removeCheckboxFromTodoInList(todoListID, todoID, checkboxID) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.removeCheckboxFromTodo(todoID, checkboxID);
            }
        },

        // непонятно, надо ли
        toggleCheckboxInTodoList(todoListID, todoID, checkboxID) {
            const todoList = findTodoListByID(todoListID);
            if (todoList) {
                todoList.toggleCheckboxInTodo(todoID, checkboxID);
            }
        },

        getTodoListsData(todoListID) {
            if (todoListID) {
                const todoList = findTodoListByID(todoListID);
                if (todoList) {
                    return todoList.getTodoListData();
                } else {
                    return null;
                }
            }

            return todoLists.map(function (todoList) {
                const listData = todoList.getTodoListData(); 
                return {
                    id: todoList.id,
                    title: todoList.getTitle(),
                    taskCount: listData.todos.length
                };
            });
        },

        onChange(listenerFunction) {
            listeners.push(listenerFunction);
        },
    };
}