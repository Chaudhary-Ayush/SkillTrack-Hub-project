import React, { useState, useEffect } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { FiClock, FiBookOpen } from 'react-icons/fi';

const Dashboard = () => {
  const { state } = usePlanner();
  const { classes, exams } = state;
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000); // update every minute
    return () => clearInterval(timer);
  }, []);

  const getDayString = (dayIndex) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayIndex];
  };

  const getDashboardData = () => {
    const currentDay = getDayString(currentTime.getDay());
    const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();

    let currentClass = null;
    let nextClass = null;

    const todayClasses = classes
      .filter(c => c.day === currentDay)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

    for (const c of todayClasses) {
      const [sH, sM] = c.startTime.split(':').map(Number);
      const [eH, eM] = c.endTime.split(':').map(Number);
      const startMins = sH * 60 + sM;
      const endMins = eH * 60 + eM;

      if (currentMinutes >= startMins && currentMinutes <= endMins) {
        currentClass = c;
      } else if (currentMinutes < startMins && !nextClass) {
        nextClass = c;
      }
    }

    // Upcoming exams
    const todayStr = new Date(currentTime.getTime() - currentTime.getTimezoneOffset() * 60000).toISOString().split('T')[0];
    const upcomingExams = exams
      .filter(e => e.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 2);

    return { currentClass, nextClass, upcomingExams };
  };

  const { currentClass, nextClass, upcomingExams } = getDashboardData();

  return (
    <div className="dashboard">
      <h1>Welcome back! 👋</h1>
      <p className="text-secondary mb-4">Here's your study overview for today.</p>

      <div className="grid grid-cols-2">
        <div className="glass-panel">
          <h2 className="flex items-center gap-2 text-gradient"><FiClock /> Class Schedule</h2>
          
          <h3 className="mt-4 text-secondary" style={{ fontSize: '1rem' }}>Current Class</h3>
          {currentClass ? (
            <div className="mt-2 p-4" style={{ background: 'var(--accent-gradient)', borderRadius: '12px' }}>
              <h3 style={{ margin: 0 }}>{currentClass.subject}</h3>
              <p style={{ margin: '0.5rem 0 0', opacity: 0.9 }}>{currentClass.startTime} - {currentClass.endTime} | {currentClass.location}</p>
            </div>
          ) : (
            <p className="text-secondary mt-2">No ongoing class right now.</p>
          )}

          <h3 className="mt-4 text-secondary" style={{ fontSize: '1rem' }}>Next Up</h3>
          {nextClass ? (
            <div className="mt-2 flex justify-between items-center" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
              <div>
                <h4 style={{ margin: 0 }}>{nextClass.subject}</h4>
                <div className="text-secondary" style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>
                  {nextClass.startTime} - {nextClass.endTime} | {nextClass.location}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-secondary mt-2">No more classes today. 🎉</p>
          )}
        </div>

        <div className="glass-panel">
          <h2 className="flex items-center gap-2 text-gradient"><FiBookOpen /> Upcoming Exams</h2>
          {upcomingExams.length > 0 ? (
            <div className="flex flex-col gap-2 mt-4">
              {upcomingExams.map(ex => {
                const daysLeft = Math.ceil((new Date(ex.date) - currentTime) / (1000 * 60 * 60 * 24));
                return (
                  <div key={ex.id} className="flex justify-between items-center" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                     <div>
                        <h4 style={{ margin: 0 }}>{ex.subject}</h4>
                        <div className="text-secondary" style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>
                          {ex.date}
                        </div>
                     </div>
                     <span className={`badge ${daysLeft <= 7 ? 'badge-warning' : 'badge-info'}`}>
                       {daysLeft === 0 ? 'Today' : `${daysLeft} Days Left`}
                     </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-secondary mt-4">No exams scheduled.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
