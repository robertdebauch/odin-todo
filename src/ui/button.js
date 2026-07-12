import { icons, createIcon } from './icons.js';

export function renderActionButton(text) {
    const actionButton = document.createElement('div');
    actionButton.classList.add('btn');
    actionButton.classList.add('action-btn');

    const buttonText = document.createElement('span');
    buttonText.textContent = text;

    // maybe i should use parameters for icon? later i think. 
    // this way i can choose the design of the button, the text and the icon
    // in the call. but for now it's not a priority for me.
    // function renderActionButton(text, icon)
    const buttonIcon = createIcon(
        icons.addIcon, 'Add Task Icon', 'app-icon add-task-icon'
    )

    actionButton.append(buttonIcon, buttonText);

    return actionButton;
}