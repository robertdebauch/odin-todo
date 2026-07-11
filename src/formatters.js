import { format, isToday, isTomorrow, isYesterday, isPast } from 'date-fns';
import { enUS } from 'date-fns/locale';

export function formatDueDate(date) {
    if (!date) {
        return;
    }

    if (isToday(date)) {
        return 'Today';
    }

    if (isTomorrow(date)) {
        return 'Tomorrow';
    }

    if (isYesterday(date)) {
        return 'Yesterday';
    }

    if (isPast(date)) {
        return 'Too late!';
    }

    return format(
        date,
        'EEEE, d MMMM',
        {
            locale: enUS
        }
    );
}

export function tooLate(date) {
    if (!date) {
        return false;
    }
    return isPast(date);
}