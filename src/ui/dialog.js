import { icons, createIcon } from './icons.js';
import { createButton } from './button.js';

function createDialogButtons() {
    const buttonsContainer = document.createElement('div');
    buttonsContainer.classList.add('dialog-buttons-container');

    const cancelButton = createButton({
        text: 'Cancel',
        icon: null,
        classes: ['dialog-btn', 'cancel-btn'],
    });

    const saveButton = createButton({
        text: 'Save',
        icon: null,
        classes: ['dialog-btn', 'save-btn'],
    });

    buttonsContainer.append(cancelButton, saveButton);
    return { buttonsContainer, cancelButton, saveButton };
}

export function showTodoDialog(todoData = null, options = {}) {

    const { availableLists = null } = options;

    const overlay = document.createElement('div');
    overlay.classList.add('dialog-overlay');

    const dialog = document.createElement('div');
    dialog.classList.add('todo-dialog');

    const closeButton = createButton({
        text: null,
        icon: createIcon(icons.closeDialog, 'Close Dialog Window', 'app-icon close-dialog-icon'),
        classes: [],
        // onClick: 
    });

    const dialogTitle = document.createElement('h3')

    if (todoData) {
        dialogTitle.textContent = 'Edit Todo';
    } else {
        dialogTitle.textContent = 'New Todo';
    }

    // dialog elements

    function fillInput({
        data = todoData,
        element,
        field,
        callback
    } = {}) {
        let value = data && data[field];

        if (typeof callback === 'function') {
            value = callback(value);
        }

        if (element.type === 'checkbox') {
            element.checked = Boolean(value);
        } else {
            // можно (value === null || value === undefined) ? '' : value
            element.value = value ?? '';
        }
    }

    const todoTitleInput = document.createElement('input');
    todoTitleInput.name = 'Todo Title'
    todoTitleInput.type = 'text';
    todoTitleInput.placeholder = 'Todo Title';
    todoTitleInput.classList.add('todo-dialog-input');

    fillInput({
        element: todoTitleInput,
        field: 'title',
    });


    const todoDefinitionInput = document.createElement('textarea');
    todoDefinitionInput.name = 'Todo Definition';
    todoDefinitionInput.placeholder = 'Add A Short Definition of your Todo';
    todoDefinitionInput.classList.add('todo-dialog-textarea');

    fillInput({
        element: todoDefinitionInput,
        field: 'definition',
    });

    const todoPrioritySwitcher = document.createElement('input');
    todoPrioritySwitcher.name = 'Todo Priority Switcher';
    todoPrioritySwitcher.type = 'checkbox';
    todoPrioritySwitcher.classList.add('todo-priority-switcher');

    fillInput({
        element: todoPrioritySwitcher,
        field: 'priority',
        callback: (value) => Boolean(value),
    });

    const todoDueDate = document.createElement('input');
    todoDueDate.name = 'Todo Due Date';
    todoDueDate.type = 'date';
    todoDueDate.classList.add('todo-dialog-date');

    fillInput({
        element: todoDueDate,
        field: 'dueDate',
        callback: (value) => {
            if (!value) {
                return null;
            }

            const isoString = new Date(value).toISOString();
            return isoString.split('T')[0];
        }
    });

    const todoNotesInput = document.createElement('textarea');
    todoNotesInput.name = 'Todo Notes';
    todoNotesInput.placeholder = 'Some Notes About Your Todo';
    todoNotesInput.classList.add('todo-dialog-textarea'); // может другой? пока не знаю

    fillInput({
        element: todoNotesInput,
        field: 'notes'
    });



    const { buttonsContainer, cancelButton, saveButton } = createDialogButtons();

    dialog.append(
        closeButton, dialogTitle, todoTitleInput, todoDefinitionInput,
        todoPrioritySwitcher, todoDueDate, todoNotesInput, buttonsContainer
    );

    overlay.append(dialog);

    document.body.appendChild(overlay);

    function closeDialog() {
        overlay.remove();
    }

    let listSelectElement = null;
    if (availableLists) {
        const selectContainer = document.createElement('div');
        selectContainer.classList.add('dialog-select-container');

        listSelectElement = document.createElement('select');
        listSelectElement.classList.add('dialog-select');

        const defaultListOption = document.createElement('option');
        defaultListOption.value = '';
        defaultListOption.textContent = 'Select a list for the todo'
        listSelectElement.appendChild(defaultListOption);

        availableLists.forEach(list => {
            const option = document.createElement('option');
            option.value = list.id;
            option.textContent = list.title;
            listSelectElement.appendChild(option);
        });

        selectContainer.appendChild(listSelectElement);
        dialog.insertBefore(selectContainer, todoTitleInput);
    }

    return new Promise(
        function (resolve) {

            cancelButton.addEventListener('click', function () {
                closeDialog();
                resolve(null); // отменяем и даём null
            });


            saveButton.addEventListener('click', function () {
                const newTitle = todoTitleInput.value.trim();
                if (newTitle === '') {
                    alert('Title cannot be empty');
                    return;
                }
                const newDefinition = todoDefinitionInput.value.trim();
                const newPriority = todoPrioritySwitcher.checked;
                const newDueDate = todoDueDate.value;
                const newNotes = todoNotesInput.value.trim();

                let selectedListId = null;
                if (listSelectElement) {
                    selectedListId = listSelectElement.value;
                    if (!selectedListId) {
                        alert('Please choose the list for your task!')
                        return;
                    }
                }

                const result = {
                    fields: {
                        title: newTitle,
                        definition: newDefinition,
                        priority: newPriority,
                        dueDate: newDueDate,
                        notes: newNotes,
                    },
                    listId: selectedListId,
                }
                resolve(result);

            });

            closeButton.addEventListener('click', function () {
                closeDialog();
                resolve(null);
            });

        });
}

export function showListDialog(currentTitle = '') {

    const overlay = document.createElement('div');
    overlay.classList.add('dialog-overlay');

    const dialog = document.createElement('div');
    dialog.classList.add('todo-dialog');


    const closeButton = createButton({
        text: null,
        icon: createIcon(icons.closeDialog, 'Close Dialog Window', 'app-icon close-dialog-icon'),
        classes: [],
        // onClick: 
    });

    const dialogTitle = document.createElement('h3')
    if (currentTitle) {
        dialogTitle.textContent = 'Edit List';
    } else {
        dialogTitle.textContent = 'New List';
    }

    const todoListTitleInput = document.createElement('input');
    todoListTitleInput.name = 'Todo List Title'
    todoListTitleInput.type = 'text';
    todoListTitleInput.placeholder = 'Todo List Title';
    todoListTitleInput.classList.add('list-dialog-input');

    if (currentTitle) {
        todoListTitleInput.value = currentTitle;
    }

    const { buttonsContainer, cancelButton, saveButton } = createDialogButtons();

    dialog.append(
        closeButton, dialogTitle, todoListTitleInput, buttonsContainer
    );

    overlay.append(dialog);
    document.body.appendChild(overlay);

    function closeDialog() {
        overlay.remove();
    }

    return new Promise(
        function (resolve) {

            cancelButton.addEventListener('click', function () {
                closeDialog();
                resolve(null); // отменяем и даём null
            });

            saveButton.addEventListener('click', function () {
                const newTitle = todoListTitleInput.value.trim();
                if (newTitle !== '') {
                    resolve(newTitle);
                } else {
                    alert('Title cannot be empty!');
                }

            });

            closeButton.addEventListener('click', function () {
                closeDialog();
                resolve(null);
            });

        });
}