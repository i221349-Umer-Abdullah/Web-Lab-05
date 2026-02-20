// Task 4 - Debug and Correct the Code

// =============================================
// Part A - getAverage
// =============================================

// BUGGY VERSION: map() does not accumulate into sum
const getAverageBug = (arr) => {
    let sum = 0;
    arr.map(num => sum + num); // wrong: map returns a new array, sum is never updated
    return sum / arr.length;
};

// FIXED VERSION: forEach with += actually updates sum
const getAverageFix = (arr) => {
    let sum = 0;
    arr.forEach(num => sum += num); // correct: sum is updated on each iteration
    return sum / arr.length;
};

document.getElementById('out-a-bug').textContent = getAverageBug([10, 20, 30]); // => NaN (sum stays 0)
document.getElementById('out-a-fix').textContent = getAverageFix([10, 20, 30]); // => 20

// =============================================
// Part B - findLongestWord
// =============================================

// BUGGY VERSION: missing return b — returns undefined when b is longer
function findLongestWordBug(str) {
    let words = str.split(' ');
    return words.reduce((a, b) => {
        if (a.length > b.length)
            return a;
        // missing return b — when b is longer, undefined is returned
    });
}

// FIXED VERSION: ternary ensures both cases always return a value
function findLongestWordFix(str) {
    let words = str.split(' ');
    return words.reduce((a, b) => {
        return a.length >= b.length ? a : b; // correct: always returns the longer word
    });
}

let sentence = 'JavaScript is very powerful language';
document.getElementById('out-b-bug').textContent = String(findLongestWordBug(sentence)); // => undefined
document.getElementById('out-b-fix').textContent = findLongestWordFix(sentence);         // => "JavaScript"

// =============================================
// Part C - checkPass
// =============================================

// BUGGY VERSION: filter() always returns an array — even [] is truthy
const checkPassBug = (marks) => {
    if (marks.filter(m => m >= 50)) // wrong: an empty array is still truthy
        return 'Pass';
    else
        return 'Fail';
};

// FIXED VERSION: some() returns a real boolean
const checkPassFix = (marks) => {
    if (marks.some(m => m >= 50)) // correct: returns true only if at least one mark >= 50
        return 'Pass';
    else
        return 'Fail';
};

document.getElementById('out-c-bug').textContent = checkPassBug([20, 30, 40]); // => "Pass" (wrong)
document.getElementById('out-c-fix').textContent = checkPassFix([20, 30, 40]); // => "Fail" (correct)
