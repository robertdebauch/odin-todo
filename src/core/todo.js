import { createChecklistItem } from "./checkbox.js";
import { parseISO } from 'date-fns';

export function createToDoItem(fields) {

    if (!fields || !fields.title || fields.title.trim() === "") {
        throw new Error("Unable to create ToDo: field 'title' is required and MUST not be empty");
    }

    const id = crypto.randomUUID();

    let parsedDueDate = null;
    if (fields.dueDate) {
        parsedDueDate = parseISO(fields.dueDate);
    }


    const todoData = {
        title: fields.title.trim(),
        definition: fields.definition || "",
        priority: fields.priority ?? false,
        dueDate: parsedDueDate,
        notes: fields.notes || "",
        completed: false,
        checklist: (fields.checklist || []).map(function (item) {
            const checkbox = createChecklistItem(item.text);
            if (item.checked) {
                checkbox.toggleCheckbox();
            }
            return checkbox;
        })
    }

    return {
        id,

        getTodoData() {
            return {
                id,
                title: todoData.title,
                definition: todoData.definition,
                priority: todoData.priority,
                dueDate: todoData.dueDate,
                notes: todoData.notes,
                completed: todoData.completed,
                checklist: todoData.checklist.map(function (checkbox) {
                    return checkbox.getCheckListData();
                }),
            };
        },

        updateTodo(newFields) {
            if (newFields.title !== undefined) {
                todoData.title = newFields.title.trim();
            }
            if (newFields.definition !== undefined) {
                todoData.definition = newFields.definition;
            }
            if (newFields.priority !== undefined) {
                todoData.priority = newFields.priority;
            }
            if (newFields.dueDate !== undefined) {
                if (newFields.dueDate) {
                    todoData.dueDate = parseISO(newFields.dueDate);
                } else {
                    todoData.dueDate = null;
                }
            }
            if (newFields.notes !== undefined) {
                todoData.notes = newFields.notes;
            }
            if (newFields.completed !== undefined) {
                todoData.completed = newFields.completed;
            }
            if (newFields.checklist !== undefined) {
                todoData.checklist = newFields.checklist.map(function (item) {
                    const checkbox = createChecklistItem(item.text);
                    if (item.checked) {
                        checkbox.toggleCheckbox();
                    }
                    return checkbox;
                });
            }
        },

        toggleTodoStatus() {
            todoData.completed = !todoData.completed;
        },

        addCheckbox(text) {
            const newCheckbox = createChecklistItem(text);
            todoData.checklist.push(newCheckbox);
        },

        removeCheckbox(checkboxID) {
            todoData.checklist = todoData.checklist.filter(item => item.id !== checkboxID);
        },

        toggleSpecificCheckbox(checkboxID) {
            const checkbox = todoData.checklist.find(item => item.id === checkboxID);

            if (checkbox) {
                checkbox.toggleCheckbox();
            }
        }


    };
}

