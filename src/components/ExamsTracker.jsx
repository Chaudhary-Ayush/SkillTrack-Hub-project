import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { v4 as uuidv4 } from 'uuid';
import { FiPlus, FiTrash2, FiCalendar } from 'react-icons/fi';

const ExamsTracker = () => {
  const { state, dispatch } = usePlanner();
  const { exams } = state;
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    date: '',
    syllabus: ''
  });

  const handleAddExam = (e) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_EXAM',
      payload: { ...formData, id: uuidv4() }
    });
    setShowAdd(false);
    setFormData({ subject: '', date: '', syllabus: '' });
  };

  const sortedExams = [...exams].sort((a, b) => new Date(a.date) - new Date(b.date));
  const today = new Date();
  // Strip time from today for accurate day diff
  today.setHours(0, 0, 0, 0);

  return (
    <div className="exams-tracker">
      <div className="flex justify-between items-center mb-4">
        <h1>Exams Tracker</h1>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          <FiPlus /> {showAdd ? 'Close' : 'Add Exam'}
        </button>
      </div>

      {showAdd && (
        <div className="glass-panel mb-4">
          <h3>Add Upcoming Exam</h3>
          <form onSubmit={handleAddExam} className="grid grid-cols-3 mt-4">
            <div>
              <label>Subject</label>
              <input required type="text" className="input-field" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} placeholder="e.g. Operating Systems" />
            </div>
            <div>
              <label>Date</label>
              <input required type="date" className="input-field" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label>Syllabus / Topics</label>
              <input type="text" className="input-field" value={formData.syllabus} onChange={e => setFormData({...formData, syllabus: e.target.value})} placeholder="Chapters 1-5" />
            </div>
            <div className="mt-4">
              <button type="submit" className="btn btn-primary">Save Exam</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-2 mt-4">
        {sortedExams.map(ex => {
          const exDate = new Date(ex.date);
          exDate.setHours(0,0,0,0);
          const daysLeft = Math.ceil((exDate - today) / (1000 * 60 * 60 * 24));
          
          let alertClass = '';
          if (daysLeft < 0) alertClass = 'badge-secondary';
          else if (daysLeft <= 7) alertClass = 'badge-danger';
          else if (daysLeft <= 14) alertClass = 'badge-warning';
          else alertClass = 'badge-success';

          return (
            <div key={ex.id} className="glass-panel relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-gradient" style={{ margin: 0 }}>{ex.subject}</h3>
                  <button onClick={() => dispatch({ type: 'DELETE_EXAM', payload: ex.id })} className="btn btn-danger" style={{ padding: '0.4rem' }}>
                    <FiTrash2 />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2 text-secondary">
                  <FiCalendar /> {ex.date}
                </div>
                {ex.syllabus && (
                   <p className="mt-2 text-secondary" style={{ fontSize: '0.9rem' }}>
                     <strong>Syllabus:</strong> {ex.syllabus}
                   </p>
                )}
              </div>
              
              <div className="mt-6 pt-4 border-t" style={{ borderTop: '1px solid var(--border-glass)' }}>
                {daysLeft < 0 ? (
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>Completed</span>
                ) : (
                  <span className="text-xl font-bold" style={{ color: daysLeft <= 7 ? 'var(--danger)' : 'var(--text-primary)' }}>
                    {daysLeft === 0 ? 'Today!' : `${daysLeft} days remaining`}
                    {daysLeft <= 7 && daysLeft > 0 && <span className="ml-2 text-sm">🔥 Intensive Study Recommended</span>}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {exams.length === 0 && !showAdd && (
        <div className="glass-panel text-center text-secondary">
          <p>No exams tracked yet.</p>
        </div>
      )}
    </div>
  );
};

export default ExamsTracker;
