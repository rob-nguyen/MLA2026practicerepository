# Student Participation Tracker - Spring 2026

A web-based spreadsheet application for tracking student participation throughout the Spring 2026 semester.

## Features

- **45 Class Days**: Automatically includes all Monday, Wednesday, and Friday dates from January 12 to April 24, 2026
- **Easy Participation Tracking**: Click any cell to mark a student as present for that day
- **Persistent Storage**: All data is automatically saved to your browser's local storage
- **Student Management**: Add and remove students with ease
- **Participation Totals**: Automatic calculation of total participation days for each student
- **Data Export**: Export attendance data as CSV for further analysis
- **Responsive Design**: Works on desktop and mobile devices
- **Sticky Headers**: Student names and dates remain visible while scrolling

## How to Use

### Opening the Application

Simply open `index.html` in any modern web browser.

### Adding Students

1. Type a student's name in the input field at the top
2. Click "Add Student" or press Enter
3. The student will appear in the table with a row for tracking participation

### Marking Participation

- Click on any date cell for a student to mark them as present (✓)
- Click again to remove the checkmark
- The total column automatically updates

### Managing Students

- Click the "Remove" button next to a student's name to delete them from the list
- A confirmation dialog will appear before deletion

### Exporting Data

Click the "Export Data" button to download a CSV file containing all participation data. The file includes:
- Student names
- Total participation days
- Individual attendance for each class date

### Clearing Data

Click "Clear All Data" to reset the entire spreadsheet. This action cannot be undone.

## Technical Details

- **Pure HTML/CSS/JavaScript**: No dependencies or frameworks required
- **Local Storage**: Data persists between sessions in your browser
- **Responsive Layout**: Optimized for both desktop and mobile viewing
- **Sticky Positioning**: Student names and date headers stay visible while scrolling

## Browser Compatibility

Works with all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Class Schedule

- **Semester**: Spring 2026
- **Start Date**: January 12, 2026
- **End Date**: April 24, 2026
- **Meeting Days**: Monday, Wednesday, Friday
- **Total Class Days**: 45

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `script.js` - Application logic and functionality
