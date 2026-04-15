import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { FiHome, FiCalendar, FiBookOpen, FiAward, FiStar } from 'react-icons/fi';

import Dashboard from './components/Dashboard';
import Timetable from './components/Timetable';
import ExamsTracker from './components/ExamsTracker';
import StudyPlanner from './components/StudyPlanner';
import SkillsTracker from './components/SkillsTracker';
import AIRecommendations from './components/AIRecommendations';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <div className="logo-container">
            <FiBookOpen className="logo-icon" />
            <h2>Study<span className="text-gradient">Plan</span></h2>
          </div>
          
          <nav>
            <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiHome /> Dashboard
            </NavLink>
            <NavLink to="/timetable" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiCalendar /> Timetable
            </NavLink>
            <NavLink to="/study-planner" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiBookOpen /> Study Planner
            </NavLink>
            <NavLink to="/exams" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiStar /> Exams & AI
            </NavLink>
            <NavLink to="/skills" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <FiAward /> Skills Tracker
            </NavLink>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/study-planner" element={<StudyPlanner />} />
            <Route path="/exams" element={
              <div className="flex flex-col gap-6">
                <ExamsTracker />
                <AIRecommendations />
              </div>
            } />
            <Route path="/skills" element={<SkillsTracker />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
