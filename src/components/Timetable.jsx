import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { v4 as uuidv4 } from 'uuid';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const Timetable = () => {
  const { state, dispatch } = usePlanner();
  const { classes } = state;

  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:00',
    type: 'Lecture',
    location: ''
  });

  const handleAddClass = (e) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_CLASS',
      payload: { ...formData, id: uuidv4() }
    });
    setShowAdd(false);
    setFormData({ subject: '', day: 'Monday', startTime: '09:00', endTime: '10:00', type: 'Lecture', location: '' });
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_CLASS', payload: id });
  };

  return (
    <div className="timetable-container">
      <div className="flex justify-between items-center mb-4">
        <h1>Class Timetable</h1>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          <FiPlus /> {showAdd ? 'Close' : 'Add Class'}
        </button>
      </div>

      {showAdd && (
        <div className="glass-panel mb-4">
          <h3>Add New Class</h3>
          <form onSubmit={handleAddClass} className="grid grid-cols-3 mt-4">
            <div>
              <label>Subject</label>
              <input required type="text" className="input-field" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} placeholder="e.g. Data Structures" />
            </div>
            <div>
              <label>Day</label>
              <select className="input-field" value={formData.day} onChange={e => setFormData({ ...formData, day: e.target.value })}>
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label>Type</label>
              <input type="text" className="input-field" value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} placeholder="Lecture, Lab, etc." />
            </div>
            <div>
              <label>Start Time</label>
              <input required type="time" className="input-field" value={formData.startTime} onChange={e => setFormData({ ...formData, startTime: e.target.value })} />
            </div>
            <div>
              <label>End Time</label>
              <input required type="time" className="input-field" value={formData.endTime} onChange={e => setFormData({ ...formData, endTime: e.target.value })} />
            </div>
            <div>
              <label>Location</label>
              <input type="text" className="input-field" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="Room 101" />
            </div>
            <div className="mt-4">
              <button type="submit" className="btn btn-primary">Save Class</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 mt-4 gap-4">
        {DAYS.map(day => {
          const dayClasses = classes.filter(c => c.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
          if (dayClasses.length === 0) return null;

          return (
            <div key={day} className="glass-panel">
              <h3 className="text-gradient">{day}</h3>
              <div className="flex flex-col gap-2 mt-4">
                {dayClasses.map(c => (
                  <div key={c.id} className="flex justify-between items-center" style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
                    <div>
                      <h4 style={{ margin: 0 }}>{c.subject} <span className="badge badge-info">{c.type}</span></h4>
                      <div className="text-secondary" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                        {c.startTime} - {c.endTime} | {c.location}
                      </div>
                    </div>
                    <button onClick={() => handleDelete(c.id)} className="btn btn-danger" style={{ padding: '0.5rem' }}>
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        {classes.length === 0 && !showAdd && (
          <div className="glass-panel text-center text-secondary">
            <p>No classes scheduled yet. Add your first class!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timetable;
