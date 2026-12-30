// Removes anything that isn't a letter or space while the user types
export const lettersOnly = (value) => value.replace(/[^A-Za-z ]/g, '').slice(0, 50);
// Trims the ends and collapses repeated spaces before saving
export const clean = (value) => value.trim().replace(/ +/g, ' ');
