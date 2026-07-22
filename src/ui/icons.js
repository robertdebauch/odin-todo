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
import close_icon from '../icons/14_close.svg?raw';
import textarea_icon from '../icons/15_textarea_icon.svg?raw';
import list_select_icon from '../icons/16_list_select_icon.svg?raw';
import notes_icon from '../icons/17_notes.svg?raw';
import drop_down_icon from '../icons/18_dropdown_down_icon.svg?raw'; 
import drop_up_icon from '../icons/19_dropdown_up_icon.svg?raw';
import remove_checklist from '../icons/20_remove_checklist_icon.svg?raw';
import show_list from '../icons/21_visible_list_icon.svg?raw';
import hide_list from '../icons/22_hidden_list_icon.svg?raw';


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
    closeDialog: close_icon,
    textArea: textarea_icon,
    listSelect: list_select_icon,
    notes: notes_icon,
    drowdown: drop_down_icon,
    removeChecklist: remove_checklist,
    showList: show_list,
    hideList: hide_list
};



export function createIcon(svgRaw, alt = '', className = '') {
    const container = document.createElement('span');
    container.className = 'app-icon';
    if (className) {
        className.split(' ').forEach(function (classes) {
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