function formatTime(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const meridiem = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12; // Convert 0 to 12-hour format
    const formattedTime = `${formattedHours}:${minutes}:${seconds} ${meridiem}`;
    return formattedTime;
}

function formatDate(originalDate) {
    // Parse the original date string
    const date = new Date(originalDate);

    // Get the components of the date
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const day = String(date.getDate()).padStart(2, '0');

    // Construct the new date string in the desired format
    const formattedDate = `${month}/${day}/${year}`;

    return formattedDate;
}