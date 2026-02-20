// Task 1 - Weekly Fitness Tracker
// Initial step data for each day of the week (Monday to Sunday)
let steps = [4500, 6200, 5800, 7100, 4900, 8300, 6700];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Updates the step count for a specific day (0-based index)
function addSteps(dayIndex, newSteps) {
    if (dayIndex < 0 || dayIndex > 6) {
        log('addSteps: Invalid day index. Must be 0 to 6.');
        return;
    }
    steps[dayIndex] = newSteps;
    log('addSteps(' + dayIndex + ', ' + newSteps + ') => ' + DAYS[dayIndex] + ' updated to ' + newSteps);
    render();
}

// Returns the highest step count of the week
function getHighestSteps() {
    return Math.max(...steps);
}

// Returns the lowest step count of the week
function getLowestSteps() {
    return Math.min(...steps);
}

// Calculates and returns the average steps for the week
function getAverageSteps() {
    let total = steps.reduce(function (sum, s) { return sum + s; }, 0);
    return Math.round(total / steps.length);
}

// Returns an array of step counts that are above the weekly average
function getAboveAverageDays() {
    let avg = getAverageSteps();
    return steps.filter(function (s) { return s > avg; });
}

// --- UI helpers ---

function log(msg) {
    let pre = document.getElementById('output');
    pre.textContent += msg + '\n';
    pre.scrollTop = pre.scrollHeight;
}

function render() {
    let avg = getAverageSteps();
    let high = getHighestSteps();
    let low = getLowestSteps();
    let aboveAvg = getAboveAverageDays();

    // Fill the table
    let tbody = document.getElementById('steps-table');
    tbody.innerHTML = '';
    steps.forEach(function (s, i) {
        let tr = document.createElement('tr');
        if (s > avg) tr.style.fontWeight = 'bold';
        tr.innerHTML = '<td>' + DAYS[i] + '</td><td>' + s + '</td><td>' + (s > avg ? 'Above' : 'Below') + '</td>';
        tbody.appendChild(tr);
    });

    // Stats
    document.getElementById('stat-high').textContent = high;
    document.getElementById('stat-low').textContent = low;
    document.getElementById('stat-avg').textContent = avg;

    log('getHighestSteps()     => ' + high);
    log('getLowestSteps()      => ' + low);
    log('getAverageSteps()     => ' + avg);
    log('getAboveAverageDays() => [' + aboveAvg.join(', ') + ']');
    log('---');
}

function handleUpdate() {
    let dayIndex = parseInt(document.getElementById('day-select').value);
    let newSteps = parseInt(document.getElementById('steps-input').value);
    let msg = document.getElementById('update-msg');

    if (isNaN(newSteps) || newSteps < 0) {
        msg.style.color = 'red';
        msg.textContent = 'Please enter a valid number.';
        return;
    }
    msg.style.color = 'green';
    msg.textContent = DAYS[dayIndex] + ' updated to ' + newSteps + ' steps.';
    addSteps(dayIndex, newSteps);
}

// --- Initialize ---
log('Initial data: [' + steps.join(', ') + ']');
log('---');
render();
