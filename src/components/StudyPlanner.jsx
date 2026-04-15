import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { v4 as uuidv4 } from 'uuid';
import { FiCheckCircle, FiCircle, FiTrash2, FiAlertTriangle } from 'react-icons/fi';

const StudyPlanner = () => {
  const { state, dispatch } = usePlanner();
  const { tasks, exams } = state;
  const [taskText, setTaskText] = useState('');
  const [duration, setDuration] = useState('1');

  // Check if any exam is within 7 days
  const today = new Date();
  today.setHours(0,0,0,0);
  
  let closestExam = null;
  let minDaysLeft = Infinity;
  
  exams.forEach(ex => {
    const exDate = new Date(ex.date);
    exDate.setHours(0,0,0,0);
    const diff = Math.ceil((exDate - today) / (1000 * 60 * 60 * 24));
    if (diff >= 0 && diff <= 7 && diff < minDaysLeft) {
      minDaysLeft = diff;
      closestExam = ex;
    }
  });

  const isIntensiveMode = closestExam !== null;

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    
    // Auto study adjustment: If intensive mode, recommend/apply 1.5x duration visually.
    const finalDuration = isIntensiveMode ? (parseFloat(duration) * 1.5).toFixed(1) : duration;

    dispatch({
      type: 'ADD_TASK',
      payload: { 
        id: uuidv4(), 
        text: taskText, 
        duration: finalDuration, 
        originalDuration: duration,
        completed: false, 
        date: new Date().toISOString().split('T')[0] 
      }
    });
    setTaskText('');
    setDuration('1');
  };

  const currentToday = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.date === currentToday);
  const completedTasks = todayTasks.filter(t => t.completed).length;
  const progressPercent = todayTasks.length > 0 ? (completedTasks / todayTasks.length) * 100 : 0;

  return (
    <div className="study-planner">
      <h1>Daily Study Planner</h1>
      
      {isIntensiveMode && (
         <div className="glass-panel mb-4 flex items-center gap-4" style={{ borderLeft: '4px solid var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}>
           <FiAlertTriangle style={{ fontSize: '2rem', color: 'var(--danger)' }} />
           <div>
             <h3 style={{ margin: 0, color: 'var(--danger)' }}>Auto Study Adjustment Active</h3>
             <p style={{ margin: '0.2rem 0 0' }}>Exam "{closestExam.subject}" is in {minDaysLeft} days! Study times are automatically scaled by 1.5x to ensure readiness.</p>
           </div>
         </div>
      )}

      <div className="grid grid-cols-3">
        <div className="glass-panel col-span-1 h-fit">
          <h3>Add Task</h3>
          <form onSubmit={handleAddTask} className="flex flex-col gap-4 mt-4">
            <div>
              <label>Task Description</label>
              <input type="text" required className="input-field" value={taskText} onChange={e => setTaskText(e.target.value)} placeholder="e.g. Read Chapter 4" />
            </div>
            <div>
              <label>Est. Duration (hrs)</label>
              <input type="number" step="0.5" min="0.5" required className="input-field" value={duration} onChange={e => setDuration(e.target.value)} />
              {isIntensiveMode && <span className="text-secondary" style={{ fontSize: '0.8rem', display: 'block', marginTop: '0.2rem' }}>Will be adjusted to {(parseFloat(duration || 0) * 1.5).toFixed(1)} hrs</span>}
            </div>
            <button className="btn btn-primary w-full">Add to Plan</button>
          </form>
        </div>

        <div className="glass-panel col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3>Today's Plan</h3>
            <span className="text-secondary">{completedTasks} / {todayTasks.length} Completed</span>
          </div>

          <div style={{ width: '100%', background: 'var(--bg-primary)', height: '6px', borderRadius: '3px', marginBottom: '1.5rem', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progressPercent}%`, background: 'var(--accent-gradient)', transition: 'width 0.5s ease' }} />
          </div>

          <div className="flex flex-col gap-2">
            {todayTasks.length === 0 ? (
              <p className="text-secondary text-center py-4">No tasks planned for today. Enjoy your day or add some goals!</p>
            ) : (
              todayTasks.map(t => (
                <div key={t.id} className="flex justify-between items-center" style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px', opacity: t.completed ? 0.6 : 1 }}>
                  <div className="flex items-center gap-3 cursor-pointer" onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: t.id })}>
                    {t.completed ? <FiCheckCircle style={{ color: 'var(--success)', fontSize: '1.2rem' }} /> : <FiCircle style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }} />}
                    <span style={{ textDecoration: t.completed ? 'line-through' : 'none', fontSize: '1.1rem' }}>{t.text}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="badge badge-info">{t.duration} hrs {isIntensiveMode && '(Adj)'}</span>
                    <button onClick={() => dispatch({ type: 'DELETE_TASK', payload: t.id })} className="text-secondary hover:text-danger bg-transparent border-none cursor-pointer" style={{fontSize: '1.2rem'}}>
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPlanner;
