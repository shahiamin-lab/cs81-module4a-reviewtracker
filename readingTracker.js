// readingTracker.js
// This program tracks weekly reading activity using an array of objects.
// It demonstrates how JavaScript arrays, objects, loops, and functions
// work together to analyze and summarize reading habits.

// Weekly reading log
// This array stores reading data for each day of the week.
// Each object contains the day, the book read, and minutes spent reading.
const readingLog = [
    { day: "Monday", book: "Dune", minutes: 30 },
    { day: "Tuesday", book: "1984", minutes: 20 },
    { day: "Wednesday", book: "Dune", minutes: 25 },
    { day: "Thursday", book: "The Hobbit", minutes: 40 },
    { day: "Friday", book: "1984", minutes: 15 }
];

/**
 * This function adds a new reading entry to the weekly log.
 * It takes a day, book title, and number of minutes as input.
 * The function creates a new object and pushes it into the readingLog array.
 */
function addReadBook(day, book, minutes) {
    // Creating a new object using the provided parameters
    const newEntry = { day, book, minutes };

    // Adding the new reading entry to the existing array
    readingLog.push(newEntry);
}

/**
 * This function calculates the total number of minutes read during the week.
 * It takes an array of reading log objects as input.
 * The function returns a single number representing total minutes read.
 */
function totalReadingMinutes(log) {
    // This variable keeps a running total of all reading minutes
    let total = 0;

    // Loop through each reading entry in the log
    for (let entry of log) {
        // Accessing the minutes property allows numerical calculations
        total += entry.minutes;
    }

    // Returning the total allows reuse in other parts of the program
    return total;
}

/**
 * This function determines which book was read most frequently.
 * It uses an object to count how many times each book appears.
 * The function returns the title of the most-read book.
 */
function mostReadBook(log) {
    // This object will store book titles as keys and read counts as values
    const bookCounts = {};

    // Loop through the log to count each book occurrence
    for (let entry of log) {
        // If the book has not been counted yet, initialize it
        if (!bookCounts[entry.book]) {
            bookCounts[entry.book] = 1;
        } else {
            // Otherwise, increment the existing count
            bookCounts[entry.book]++;
        }
    }

    // Variables to track the most-read book
    let maxBook = null;
    let maxCount = 0;

    // Loop through the bookCounts object to find the highest count
    for (let book in bookCounts) {
        if (bookCounts[book] > maxCount) {
            maxBook = book;
            maxCount = bookCounts[book];
        }
    }

    // Returning the book title with the highest read count
    return maxBook;
}

/**
 * This function prints a daily summary of reading activity.
 * It loops through each entry and logs formatted output to the console.
 * The output helps visualize daily reading habits.
 */
function printDailySummary(log) {
    // Loop through each reading entry in the array
    for (let entry of log) {
        // Console output is used for display and debugging
        console.log(`${entry.day}: ${entry.minutes} mins reading "${entry.book}"`);
    }
}

// IMPROVEMENT SUGGESTION:
// The mostReadBook function could be improved by separating the counting
// logic into its own helper function to improve readability and reuse.

// --------------------
// Test Case / Example Usage
// --------------------

// Adding a new reading entry to test updated calculations
addReadBook("Saturday", "Dune", 50);

// Printing the updated daily summary
printDailySummary(readingLog);

// Running total minutes calculation with updated data
console.log("Total minutes read:", totalReadingMinutes(readingLog));

// Displaying the most frequently read book
console.log("Most read book:", mostReadBook(readingLog));
