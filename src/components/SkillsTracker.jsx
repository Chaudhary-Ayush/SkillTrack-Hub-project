import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { v4 as uuidv4 } from 'uuid';
import { FiPlus, FiTrash2, FiCheck } from 'react-icons/fi';

const SkillsTracker = () => {
  const { state, dispatch } = usePlanner();
  const { skills, activityLog } = state;
  const [showAdd, setShowAdd] = useState(false);
  const [skillName, setSkillName] = useState('');
  const [skillHours, setSkillHours] = useState('1');

  const today = new Date().toISOString().split('T')[0];

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    dispatch({ type: 'ADD_SKILL', payload: { id: uuidv4(), name: skillName, defaultHours: skillHours } });
    setShowAdd(false);
    setSkillName('');
    setSkillHours('1');
  };

  const handleToggleLog = (skillId) => {
    dispatch({ type: 'TOGGLE_SKILL_LOG', payload: { date: today, skillId } });
  };

  const todayLog = activityLog[today]?.skills || [];

  // Generate last 60 days for heatmap
  const getGraphData = () => {
    const days = [];
    const dateCursor = new Date();
    // Start from 60 days ago
    for (let i = 59; i >= 0; i--) {
      const d = new Date(dateCursor);
      d.setDate(d.getDate() - i);
      const ds = d.toISOString().split('T')[0];
      const log = activityLog[ds]?.skills || [];
      days.push({ date: ds, count: log.length });
    }
    return days;
  };

  const graphData = getGraphData();

  return (
    <div className="skills-tracker">
      <div className="flex justify-between items-center mb-4">
        <h1>Skills & Consistency Tracker</h1>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          <FiPlus /> {showAdd ? 'Close' : 'Add Skill'}
        </button>
      </div>

      {showAdd && (
        <div className="glass-panel mb-4">
          <h3>Add New Skill</h3>
          <form onSubmit={handleAddSkill} className="grid grid-cols-2 mt-4 items-end">
            <div>
              <label>Skill Name</label>
              <input required type="text" className="input-field" value={skillName} onChange={e => setSkillName(e.target.value)} placeholder="e.g. Competitive Programming" />
            </div>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <label>Daily Goal (hrs)</label>
                <input required type="number" step="0.5" min="0.5" className="input-field" value={skillHours} onChange={e => setSkillHours(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Save</button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel mb-6">
        <h3>Activity Graph (Last 60 Days)</h3>
        <div className="flex" style={{ flexWrap: 'wrap', gap: '4px', marginTop: '1rem' }}>
          {graphData.map((day, idx) => {
            let levelClass = '';
            if (day.count === 1) levelClass = 'level-1';
            else if (day.count === 2) levelClass = 'level-2';
            else if (day.count >= 3) levelClass = 'level-3';
            
            return (
              <div 
                key={day.date} 
                className={`heatmap-cell ${levelClass}`} 
                title={`${day.date}: ${day.count} skills logged`}
              ></div>
            );
          })}
        </div>
        <div className="flex gap-2 items-center mt-4 text-secondary" style={{ fontSize: '0.8rem' }}>
          <span>Less</span>
          <div className="heatmap-cell"></div>
          <div className="heatmap-cell level-1"></div>
          <div className="heatmap-cell level-2"></div>
          <div className="heatmap-cell level-3"></div>
          <span>More</span>
        </div>
      </div>

      <div className="grid grid-cols-2">
        <div className="glass-panel col-span-2">
          <h3 className="mb-4">Today's Skill Goals</h3>
          <div className="grid grid-cols-2 mt-2">
            {skills.length === 0 ? (
               <p className="text-secondary col-span-2">No skills being tracked.</p>
            ) : (
              skills.map(s => {
                const isCompletedToday = todayLog.includes(s.id);
                return (
                  <div key={s.id} className="flex justify-between items-center" style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
                    <div>
                      <h4 style={{ margin: 0 }}>{s.name}</h4>
                      <p className="text-secondary" style={{ margin: '0.2rem 0 0', fontSize: '0.9rem' }}>Goal: {s.defaultHours} hrs/day</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleToggleLog(s.id)} 
                        className={`btn ${isCompletedToday ? 'btn-primary' : ''}`}
                        style={{ padding: '0.5rem 1rem', background: isCompletedToday ? 'var(--success)' : 'rgba(255,255,255,0.05)' }}
                      >
                        {isCompletedToday ? <><FiCheck /> Done</> : 'Mark Complete'}
                      </button>
                      <button onClick={() => dispatch({ type: 'DELETE_SKILL', payload: s.id })} className="btn btn-danger" style={{ padding: '0.5rem' }}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsTracker;
