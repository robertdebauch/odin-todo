export function createMenuManager() {
    let currentOpenMenu = null;

    document.addEventListener('click', function (event) {
        const clickedOnTodoMenuIcon = event.target.closest('.todo-menu-icon');
        const clickedOnTodoMenuPanel = event.target.closest('.todo-menu-panel');

        if (!clickedOnTodoMenuIcon && !clickedOnTodoMenuPanel) {
            closeMenu();
        }
    });

    function closeMenu() {
        if (currentOpenMenu) {
            currentOpenMenu.classList.remove('visible');
            currentOpenMenu = null;
        }
    }

    function toggleMenu(toggleMenuPanel) {
        if (currentOpenMenu === toggleMenuPanel) {
            closeMenu();
        } else {
            closeMenu();
            currentOpenMenu = toggleMenuPanel;
            toggleMenuPanel.classList.add('visible');
        }
    }

    return { toggleMenu, closeMenu };
}
