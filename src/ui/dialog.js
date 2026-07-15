export function showTodoDialog(todoData = null) {

    const overlay = document.createElement('div');
    overlay.classList.add('dialog-overlay');

    const dialog = document.createElement('div');
    dialog.classList.add('todo-dialog');

    const title = document.createElement('h3')

    if (todoData) {
        title.textContent = 'Edit Task';
    } else {
        title.textContent = 'New Task';
    }

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Todo Title';
    input.classList.add('todo-dialog-input');

    if (todoData) {
        input.value = todoData.title || '';
    }

    const buttonsContainer = document.createElement('div');
    buttonsContainer.classList.add('dialog-buttons-container');

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.classList.add('dialog-btn', 'cancel-btn');

    const saveButton = document.createElement('button');
    saveButton.textContent = 'Save';
    saveButton.classList.add('dialog-btn', 'save-btn');

    buttonsContainer.append(cancelButton, saveButton);

    dialog.append(title, input, buttonsContainer);

    overlay.append(dialog);

    document.body.appendChild(overlay);

    function closeDialog() {
        overlay.remove();
    }

    // пробуем новые знания
    return new Promise(
        function (resolve) {

            cancelButton.addEventListener('click', function () {
                closeDialog();
                resolve(null); // отменяем и даём null
            });

            saveButton.addEventListener('click', function () {
                const newTitle = input.value.trim();
                if (newTitle === '') {
                    return; // пустое нельзя!
                }

                closeDialog();
                // выдаем объект, пока только заголовок
                resolve({
                    title: newTitle,
                });
            });

            // закрываем по желанию
            overlay.addEventListener('click', function (event) {
                if (event.target === overlay) {
                    closeDialog();
                    resolve(null);
                }
            });
        });
}