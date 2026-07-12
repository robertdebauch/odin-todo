import date_icon from '../icons/01_date.svg';
import priority_icon from '../icons/02_priority.svg';
import trash_icon from '../icons/03_trash.svg';
import edit_list_name_icon from '../icons/04_edit_list_name.svg';
import task_menu_icon from '../icons/05_task_menu.svg';
import task_empty_checkbox_icon from '../icons/06_task_checkbox_empty.svg'; 
import task_filled_checkbox_icon from '../icons/07_task_checkbox_filled.svg'; 
import list_checkbox_empty_icon from '../icons/08_list_checkbox_empty.svg';
import list_checkbox_filled_icon from '../icons/09_list_checkbox_filled.svg';
import add_list_icon from '../icons/10_add_list.svg';
import add_task_icon from '../icons/11_add_task.svg';
import expand_lists_icon from '../icons/12_expand.svg';
import collapse_lists_icon from '../icons/13_collapse.svg';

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

export function createIcon(imageSrc, alt = '', className = '') {
    const image = new Image();
    image.src = imageSrc;
    if (alt) {
        image.alt = alt;
    };
    if (className) {
        image.className = className;
    }

    return image;
}