// Class dates for Spring 2026 (MWF from Jan 12 to Apr 24)
const classDates = [
    "2026-01-12", "2026-01-14", "2026-01-16", "2026-01-19", "2026-01-21",
    "2026-01-23", "2026-01-26", "2026-01-28", "2026-01-30", "2026-02-02",
    "2026-02-04", "2026-02-06", "2026-02-09", "2026-02-11", "2026-02-13",
    "2026-02-16", "2026-02-18", "2026-02-20", "2026-02-23", "2026-02-25",
    "2026-02-27", "2026-03-02", "2026-03-04", "2026-03-06", "2026-03-09",
    "2026-03-11", "2026-03-13", "2026-03-16", "2026-03-18", "2026-03-20",
    "2026-03-23", "2026-03-25", "2026-03-27", "2026-03-30", "2026-04-01",
    "2026-04-03", "2026-04-06", "2026-04-08", "2026-04-10", "2026-04-13",
    "2026-04-15", "2026-04-17", "2026-04-20", "2026-04-22", "2026-04-24"
];

// Data structure to store students and their participation
let students = [];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initializeTable();
    attachEventListeners();
    updateStats();
});

// Initialize table headers with dates
function initializeTable() {
    const headerRow = document.getElementById('headerRow');

    // Add date headers
    classDates.forEach(date => {
        const th = document.createElement('th');
        th.className = 'date-header';
        th.textContent = formatDate(date);
        th.title = formatFullDate(date);
        headerRow.appendChild(th);
    });

    renderStudents();
}

// Format date as MM/DD
function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}`;
}

// Format full date for tooltip
function formatFullDate(dateString) {
    const date = new Date(dateString);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// Attach event listeners
function attachEventListeners() {
    document.getElementById('addStudent').addEventListener('click', addStudent);
    document.getElementById('studentName').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addStudent();
    });
    document.getElementById('exportData').addEventListener('click', exportData);
    document.getElementById('clearData').addEventListener('click', clearData);
}

// Add a new student
function addStudent() {
    const input = document.getElementById('studentName');
    const name = input.value.trim();

    if (!name) {
        alert('Please enter a student name');
        return;
    }

    if (students.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        alert('This student already exists');
        return;
    }

    const student = {
        id: Date.now(),
        name: name,
        participation: {}
    };

    students.push(student);
    input.value = '';
    renderStudents();
    saveData();
    updateStats();
}

// Remove a student
function removeStudent(id) {
    if (confirm('Are you sure you want to remove this student?')) {
        students = students.filter(s => s.id !== id);
        renderStudents();
        saveData();
        updateStats();
    }
}

// Render all students in the table
function renderStudents() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');

        // Student name cell
        const nameCell = document.createElement('td');
        nameCell.className = 'student-name';
        nameCell.innerHTML = `
            ${student.name}
            <button class="remove-btn" onclick="removeStudent(${student.id})">Remove</button>
        `;
        row.appendChild(nameCell);

        // Total cell
        const totalCell = document.createElement('td');
        totalCell.className = 'total-cell';
        const total = calculateTotal(student);
        totalCell.textContent = total;
        row.appendChild(totalCell);

        // Participation cells for each date
        classDates.forEach(date => {
            const cell = document.createElement('td');
            cell.className = 'participation-cell';
            cell.dataset.studentId = student.id;
            cell.dataset.date = date;

            if (student.participation[date]) {
                cell.classList.add('present');
                cell.textContent = '✓';
            }

            cell.addEventListener('click', toggleParticipation);
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

// Toggle participation for a student on a specific date
function toggleParticipation(e) {
    const cell = e.target;
    const studentId = parseInt(cell.dataset.studentId);
    const date = cell.dataset.date;

    const student = students.find(s => s.id === studentId);
    if (!student) return;

    if (student.participation[date]) {
        delete student.participation[date];
        cell.classList.remove('present');
        cell.textContent = '';
    } else {
        student.participation[date] = true;
        cell.classList.add('present');
        cell.textContent = '✓';
    }

    // Update total
    const row = cell.parentElement;
    const totalCell = row.querySelector('.total-cell');
    totalCell.textContent = calculateTotal(student);

    saveData();
}

// Calculate total participation for a student
function calculateTotal(student) {
    return Object.keys(student.participation).length;
}

// Update statistics
function updateStats() {
    document.getElementById('totalStudents').textContent = students.length;
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('studentParticipation', JSON.stringify(students));
}

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem('studentParticipation');
    if (saved) {
        students = JSON.parse(saved);
    }
}

// Export data as CSV
function exportData() {
    if (students.length === 0) {
        alert('No data to export');
        return;
    }

    let csv = 'Student Name,Total';
    classDates.forEach(date => {
        csv += ',' + formatFullDate(date);
    });
    csv += '\n';

    students.forEach(student => {
        csv += `"${student.name}",${calculateTotal(student)}`;
        classDates.forEach(date => {
            csv += ',' + (student.participation[date] ? '1' : '0');
        });
        csv += '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student-participation-spring-2026.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Clear all data
function clearData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
        students = [];
        renderStudents();
        saveData();
        updateStats();
    }
}

// Make removeStudent globally accessible
window.removeStudent = removeStudent;
