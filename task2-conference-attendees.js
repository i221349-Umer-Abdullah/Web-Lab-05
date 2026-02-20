// Task 2 - Conference Attendee Management
const MAX_CAPACITY = 100;
let attendees = [];

// Returns true if the conference has reached max capacity
function isFull() {
    return attendees.length >= MAX_CAPACITY;
}

// Adds a new attendee object if capacity is not reached
function addAttendee(name, email, ticketType) {
    if (isFull()) {
        log('addAttendee: FAILED - conference is full.');
        return false;
    }
    let attendee = { name: name, email: email, ticketType: ticketType };
    attendees.push(attendee);
    log('addAttendee("' + name + '", "' + email + '", "' + ticketType + '") => Added. Total: ' + attendees.length);
    log('isFull() => ' + isFull());
    return true;
}

// Logs all registered attendees using forEach
function listAttendees() {
    log('listAttendees() => ' + attendees.length + ' attendee(s):');
    attendees.forEach(function (a, i) {
        log('  [' + (i + 1) + '] ' + a.name + ' | ' + a.email + ' | ' + a.ticketType);
    });
}

// Returns the count of attendees with a given ticket type using filter
function countByTicketType(type) {
    return attendees.filter(function (a) { return a.ticketType === type; }).length;
}

// --- UI helpers ---

function log(msg) {
    let pre = document.getElementById('output');
    pre.textContent += msg + '\n';
    pre.scrollTop = pre.scrollHeight;
}

function render() {
    document.getElementById('cap-label').textContent =
        attendees.length + ' / ' + MAX_CAPACITY + ' registered';

    document.getElementById('count-general').textContent = countByTicketType('General');
    document.getElementById('count-vip').textContent = countByTicketType('VIP');
    document.getElementById('count-speaker').textContent = countByTicketType('Speaker');

    let tbody = document.getElementById('attendee-tbody');
    if (attendees.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">No attendees registered yet.</td></tr>';
        return;
    }
    tbody.innerHTML = attendees.map(function (a, i) {
        return '<tr><td>' + (i + 1) + '</td><td>' + a.name + '</td><td>' + a.email + '</td><td>' + a.ticketType + '</td></tr>';
    }).join('');
}

function handleRegister() {
    let name = document.getElementById('inp-name').value.trim();
    let email = document.getElementById('inp-email').value.trim();
    let ticketType = document.getElementById('inp-type').value;
    let msgEl = document.getElementById('reg-msg');

    if (!name || !email) {
        msgEl.style.color = 'red';
        msgEl.textContent = 'Please fill in all fields.';
        return;
    }

    let ok = addAttendee(name, email, ticketType);
    if (ok) {
        listAttendees();
        log('---');
        render();
        msgEl.style.color = 'green';
        msgEl.textContent = name + ' registered as ' + ticketType + '.';
        document.getElementById('inp-name').value = '';
        document.getElementById('inp-email').value = '';
    } else {
        msgEl.style.color = 'red';
        msgEl.textContent = 'Conference is full!';
    }
}

// --- Initialize ---
log('Conference Attendee Management initialized.');
log('isFull() => ' + isFull());
log('---');
render();
