const { Parser } = require('json2csv');

class CSVGenerator {
  generateAttendanceCSV(attendanceRecords) {
    const fields = [
      { label: 'Student ID', value: 'student.studentId' },
      { label: 'Student Name', value: 'student.name' },
      { label: 'Course', value: 'timetable.course.name' },
      { label: 'Date', value: 'date' },
      { label: 'Status', value: 'status' },
      { label: 'Marked At', value: 'timestamp' }
    ];
    
    const json2csvParser = new Parser({ fields });
    return json2csvParser.parse(attendanceRecords);
  }
  
  generateTaskCSV(tasks) {
    const fields = [
      { label: 'Task Title', value: 'title' },
      { label: 'Faculty', value: 'faculty.name' },
      { label: 'Course', value: 'timetable.course.name' },
      { label: 'Due Date', value: 'dueDate' },
      { label: 'Points', value: 'points' },
      { label: 'Submissions', value: 'submissions.length' }
    ];
    
    const json2csvParser = new Parser({ fields });
    return json2csvParser.parse(tasks);
  }
}

module.exports = new CSVGenerator();