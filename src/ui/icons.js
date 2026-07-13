import date_icon from '../icons/01_date.svg?raw';
import priority_icon from '../icons/02_priority.svg?raw';
import trash_icon from '../icons/03_trash.svg?raw';
import edit_list_name_icon from '../icons/04_edit_list_name.svg?raw';
import task_menu_icon from '../icons/05_task_menu.svg?raw';
import task_empty_checkbox_icon from '../icons/06_task_checkbox_empty.svg?raw'; 
import task_filled_checkbox_icon from '../icons/07_task_checkbox_filled.svg?raw'; 
import list_checkbox_empty_icon from '../icons/08_list_checkbox_empty.svg?raw';
import list_checkbox_filled_icon from '../icons/09_list_checkbox_filled.svg?raw';
import add_list_icon from '../icons/10_add_list.svg?raw';
import add_task_icon from '../icons/11_add_task.svg?raw';
import expand_lists_icon from '../icons/12_expand.svg?raw';
import collapse_lists_icon from '../icons/13_collapse.svg?raw';

//
export const icons = {
    date: date_icon,
    priority: priority_icon,
    trash: trash_icon,
    editListName: edit_list_name_icon,
    taskMenu: task_menu_icon,
    taskCheckboxEmpty: task_empty_checkbox_icon,
    taskCheckboxFilled: task_filled_checkbox_icon,
    listCheckboxEmpty: list_checkbox_empty_icon,
    listCheckboxFilled: list_checkbox_filled_icon,
    poorAddIcon: add_list_icon,
    addIcon: add_task_icon,
    expandLists: expand_lists_icon,
    collapseLists: collapse_lists_icon,
};

// export function createIcon(imageSrc, alt = '', className = '') {
//     const image = new Image();
//     image.src = imageSrc;
//     if (alt) {
//         image.alt = alt;
//     };
//     if (className) {
//         image.className = className;
//     }

//     return image;
// }

export function createIcon(svgRaw, alt = '', className = '') {
    const container = document.createElement('span');
    container.className = 'app-icon';
    if (className) {
        className.split(' ').forEach(function(classes) {
            container.classList.add(classes)
        });
    }

    if (alt) {
        container.setAttribute('role', 'img');
        container.setAttribute('aria-label', alt);
    }

    container.innerHTML = svgRaw;
    return container;
}