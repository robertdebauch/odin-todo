const STORAGE_KEY = 'todoAppData';

export function initStorage(app) {
    console.log('initStorage called');
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const data = JSON.parse(saved);
            data.forEach(function (listData) {
                const listId = app.createTodoList(listData.title);
                if (listData.todos && Array.isArray(listData.todos)) {
                    listData.todos.forEach(function (todo) {
                        try {

                            if (todo.dueDate && typeof todo.dueDate !== 'string') {
                                todo.dueDate = null;
                            }
                            if (!Array.isArray(todo.checklist)) {
                                todo.checklist = [];
                            }
                            app.addTodoToList(listId, todo);
                        } catch (taskError) {
                            console.warn('Error restoring task:', todo.title, taskError);
                        }
                    });
                }
            });
        }
    } catch (error) {
        console.warn('Failed to load data from localStorage:', error);
    }


    app.onChange(function () {
        console.log('The data has changed, saving...');
        try {
            const data = app.getTodoListsData().map(function (list) {
                return app.getTodoListsData(list.id);
            });
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (error) {
            console.warn('Failed to save data to localStorage:', error);
        }
    });
}