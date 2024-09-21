function formatTime(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours() + 2;
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    const meridiem = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;

    const formattedTime = `${formattedHours}:${minutes}:${seconds} ${meridiem}`;
    return formattedTime;
}

function formatTime24(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours() + 2;
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    const formattedTime = `${hours}:${minutes}:${seconds}`;
    return formattedTime;
}

function formatDate(originalDate, plus = 0) {
    const date = new Date(originalDate);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate() + plus).padStart(2, '0');

    const formattedDate = `${month}/${day}/${year}`.replace(/(^|\/)0+/g, '$1');

    return formattedDate;
}
