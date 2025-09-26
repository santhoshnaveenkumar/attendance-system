import React from 'react';

const TimetableDisplay = ({ timetable, attendance }) => {
  // Group timetable by day
  const groupedTimetable = timetable.reduce((acc, entry) => {
    if (!acc[entry.day]) {
      acc[entry.day] = [];
    }
    acc[entry.day].push(entry);
    return acc;
  }, {});

  // Get attendance status for a specific timetable entry
  const getAttendanceStatus = (timetableId) => {
    const today = new Date().toDateString();
    const attendanceRecord = attendance.find(att => 
      att.timetable._id === timetableId && 
      new Date(att.date).toDateString() === today
    );
    return attendanceRecord ? attendanceRecord.status : 'not marked';
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    let bgColor = 'bg-gray-100 text-gray-800';
    
    if (status === 'present') {
      bgColor = 'bg-green-100 text-green-800';
    } else if (status === 'absent') {
      bgColor = 'bg-red-100 text-red-800';
    } else if (status === 'late') {
      bgColor = 'bg-yellow-100 text-yellow-800';
    }
    
    return (
      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${bgColor}`}>
        {status}
      </span>
    );
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Day / Period
            </th>
            {[1, 2, 3, 4, 5, 6, 7].map(period => (
              <th key={period} scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Period {period}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {days.map(day => (
            <tr key={day}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {day}
              </td>
              {[1, 2, 3, 4, 5, 6, 7].map(period => {
                const entry = groupedTimetable[day]?.find(e => e.period === period);
                
                return (
                  <td key={`${day}-${period}`} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                    {entry ? (
                      <div>
                        {entry.isBreak ? (
                          <div className="text-gray-500">Break</div>
                        ) : (
                          <>
                            <div className="font-medium">{entry.course.name}</div>
                            <div className="text-xs">{entry.faculty.name}</div>
                            <div className="text-xs">{entry.classroom}</div>
                            <div className="mt-1">
                              <StatusBadge status={getAttendanceStatus(entry._id)} />
                            </div>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="text-gray-400">-</div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TimetableDisplay;