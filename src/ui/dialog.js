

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

    const todoTitleWrapper = document.createElement('div');
    todoTitleWrapper.classList.add('todo-input-wrapper');

    const todoTitleIcon = createIcon(
        icons.editListName,
        'Todo Title',
        'app-icon todo-title-icon'
    );

    const todoTitleInput = document.createElement('input');
    todoTitleInput.name = 'Todo Title'
    todoTitleInput.type = 'text';
    todoTitleInput.placeholder = 'Todo Title';
    todoTitleInput.classList.add('todo-dialog-input');

    fillInput({
        element: todoTitleInput,
        field: 'title',
    });

    todoTitleWrapper.append(todoTitleIcon, todoTitleInput);

    const todoDefinitionWrapper = document.createElement('div');
    todoDefinitionWrapper.classList.add('todo-input-wrapper');

    const todoDefinitionIcon = createIcon(
        icons.textArea,
        'Todo Definition',
        'app-icon todo-definition-icon'
    );

    const todoDefinitionInput = document.createElement('textarea');
    todoDefinitionInput.name = 'Todo Definition';
    todoDefinitionInput.placeholder = 'Add A Short Definition of your Todo';
    todoDefinitionInput.classList.add('todo-dialog-textarea');

    fillInput({
        element: todoDefinitionInput,
        field: 'definition',
    });

    todoDefinitionWrapper.append(todoDefinitionIcon, todoDefinitionInput);

    let isPriorityActive = false;
    if (todoData && todoData.priority) {
        isPriorityActive = true;
    }

    const todoPrioritySwitcher = createButton({
        text: null, // только иконка
        icon: createIcon(
            icons.priority,
            'Priority',
            isPriorityActive ? 'app-icon priority-icon priority-active' : 'app-icon priority-icon priority-inactive'
        ),
        classes: ['priority-toggle-btn'],
        onClick: function () {
            isPriorityActive = !isPriorityActive;
            const iconElement = todoPrioritySwitcher.querySelector('.priority-icon');
            if (iconElement) {
                if (isPriorityActive) {
                    iconElement.classList.add('priority-active');
                    iconElement.classList.remove('priority-inactive');
                } else {
                    iconElement.classList.add('priority-inactive');
                    iconElement.classList.remove('priority-active');
                }
            }
        }
    });

    const priorityContainer = document.createElement('div');
    priorityContainer.classList.add('priority-wrapper');
    const priorityHint = document.createElement('span');
    priorityHint.textContent = 'Toggle priority';
    priorityContainer.append(priorityHint, todoPrioritySwitcher);


    const todoDateWrapper = document.createElement('div');
    todoDateWrapper.classList.add('todo-input-wrapper');

    const todoDateIcon = createIcon(
        icons.date,
        'Todo Date',
        'app-icon todo-date-icon'
    );

    const todoDueDate = document.createElement('input');
    todoDueDate.name = 'Todo Due Date';
    todoDueDate.type = 'date';
    todoDueDate.classList.add('todo-dialog-date');

    todoDateWrapper.append(todoDateIcon, todoDueDate);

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

    const dateAndPriority = document.createElement('div');
    dateAndPriority.classList.add('date-priority-wrapper');
    dateAndPriority.append(todoDateWrapper, priorityContainer);

    const todoNotesWrapper = document.createElement('div');
    todoNotesWrapper.classList.add('todo-input-wrapper');

    const todoNotesIcon = createIcon(
        icons.notes,
        'Todo Notes',
        'app-icon todo-notes-icon'
    );

    const todoNotesInput = document.createElement('textarea');
    todoNotesInput.name = 'Todo Notes';
    todoNotesInput.placeholder = 'Some Notes About Your Todo';
    todoNotesInput.classList.add('todo-dialog-textarea'); // может другой? пока не знаю

    fillInput({
        element: todoNotesInput,
        field: 'notes'
    });

    todoNotesWrapper.append(todoNotesIcon, todoNotesInput);


    let currentChecklist = [];
    if (todoData && todoData.checklist) {
        currentChecklist = todoData.checklist.map(function (item) {
            return {
                id: item.id,
                text: item.text,
                checked: item.checked
            };
        });
    }

    const checklistSection = document.createElement('div');
    checklistSection.classList.add('dialog-checklist-section');

    const checklistTitle = document.createElement('h4');
    checklistTitle.textContent = 'Checklist'; // может это и лишнее
    checklistSection.appendChild(checklistTitle);

    const checklistItemsContainer = document.createElement('div');
    checklistItemsContainer.classList.add('checklist-items-container');
    checklistSection.appendChild(checklistItemsContainer);

    function renderChecklistItems() {
        checklistItemsContainer.innerHTML = '';

        currentChecklist.forEach(function (item, index) {
            const itemRow = document.createElement('div');
            itemRow.classList.add('checklist-item-row');

            const textSpan = document.createElement('span');
            textSpan.textContent = item.text;
            textSpan.classList.add('checklist-item-text');

            const deleteChecklistButton = createButton({
                text: null,
                icon: createIcon(icons.removeChecklist, 'Remove ChecklistItem', 'app-icon checklist-remove-icon'),
                classes: ['checklist-remove-btn'],
                onClick: function () {
                    currentChecklist.splice(index, 1);
                    renderChecklistItems();
                }
            });

            itemRow.append(textSpan, deleteChecklistButton);
            checklistItemsContainer.appendChild(itemRow);
        });

        const addItemRow = document.createElement('div');
        addItemRow.classList.add('checklist-added-row');

        const addInput = document.createElement('input');
        addInput.type = 'text';
        addInput.name = 'new_checklist_item';
        addInput.placeholder = 'New checklist item';
        addInput.classList.add('new-checklist-input');

        const addChecklistButton = createButton({
            text: 'Add',
            icon: null,
            classes: ['checklist-add-btn'],
            onClick: function () {
                const text = addInput.value.trim();

                if (text !== '') {
                    currentChecklist.push({
                        id: crypto.randomUUID(),
                        text: text,
                        checked: false
                    });

                    addInput.value = '';
                    renderChecklistItems();
                }
            }
        });

        addItemRow.append(addInput, addChecklistButton);
        checklistItemsContainer.appendChild(addItemRow);
    }

    renderChecklistItems();

    const { buttonsContainer, cancelButton, saveButton } = createDialogButtons();

    dialog.append(
        closeButton, dialogTitle, todoTitleWrapper, todoDefinitionWrapper,
        dateAndPriority, todoNotesWrapper, checklistSection, buttonsContainer
    );

    overlay.append(dialog);

    document.body.appendChild(overlay);

    function closeDialog() {
        overlay.remove();
    }

    let listSelectElement = null;
    if (availableLists) {
        const selectContainer = document.createElement('div');
        selectContainer.classList.add('todo-input-wrapper', 'select-container');

        listSelectElement = document.createElement('select');
        listSelectElement.name = 'select';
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

        if (options.currentListId) {
            listSelectElement.value = options.currentListId;
        }

        const todoSelectIcon = createIcon(
            icons.listSelect,
            'Todo Select',
            'app-icon todo-select-icon'
        );

        selectContainer.append(todoSelectIcon, listSelectElement);
        // todoSelectWrapper.append(todoSelectIcon, selectContainer);
        dialog.insertBefore(selectContainer, todoTitleWrapper);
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
                const newPriority = isPriorityActive;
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
                        checklist: currentChecklist
                    },
                    listId: selectedListId,
                }
                closeDialog();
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
                    closeDialog();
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