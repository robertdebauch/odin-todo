export function createChecklistItem(text) {
    const id = crypto.randomUUID();

    const checkListData = {
        text,
        checked: false,
    };

    return {
        id,
        
        getCheckListData() {
            return { 
                id, 
                ...checkListData 
            };
        },

        toggleCheckbox() {
            checkListData.checked = !checkListData.checked;
        },
    }
}