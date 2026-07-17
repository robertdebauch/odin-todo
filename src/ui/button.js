import { icons, createIcon } from './icons.js';



// иконка получается функцией сразу

export function createButton({ text, icon, classes = [], onClick } = {}) {
    const button = document.createElement('div');
    
    button.classList.add('btn');


    if (icon !== null) {
        const buttonIcon = icon;
        button.appendChild(buttonIcon);
    }

    
    if (text !== null && text !== undefined) {
        const buttonText = document.createElement('span');
        buttonText.textContent = text;
        button.appendChild(buttonText);
    }

    if (classes.length > 0) {
        classes.forEach((newClass) => {
            button.classList.add(newClass);
        });
    }

    if (onClick) {
        button.addEventListener('click', onClick);
    }

    return button;
}

// export function renderActionButton(text) {
//     const actionButton = document.createElement('div');
//     actionButton.classList.add('btn');
//     actionButton.classList.add('action-btn');

//     const buttonText = document.createElement('span');
//     buttonText.textContent = text;
//     const buttonIcon = createIcon(
//         icons.addIcon, 'Add Task Icon', 'app-icon add-task-icon'
//     )

//     actionButton.append(buttonIcon, buttonText);

//     return actionButton;
// }