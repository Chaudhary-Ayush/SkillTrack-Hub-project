export const initialState = {
  classes: [],
  exams: [],
  tasks: [],
  skills: [],
  activityLog: {}, 
  // activityLog structure:
  // { '2024-11-20': { skills: ['skillId_1', 'skillId_2'] } }
};

export const plannerReducer = (state, action) => {
  switch (action.type) {
    case 'INIT_DATA':
      return { ...state, ...action.payload };
      
    // --- Classes ---
    case 'ADD_CLASS':
      return { ...state, classes: [...state.classes, action.payload] };
    case 'DELETE_CLASS':
      return { ...state, classes: state.classes.filter(c => c.id !== action.payload) };
      
    // --- Exams ---
    case 'ADD_EXAM':
      return { ...state, exams: [...state.exams, action.payload] };
    case 'DELETE_EXAM':
      return { ...state, exams: state.exams.filter(e => e.id !== action.payload) };
      
    // --- Tasks ---
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        )
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
      
    // --- Skills ---
    case 'ADD_SKILL':
      return { ...state, skills: [...state.skills, action.payload] };
    case 'DELETE_SKILL':
      return { ...state, skills: state.skills.filter(s => s.id !== action.payload) };
      
    // --- Activity Logging ---
    case 'TOGGLE_SKILL_LOG': {
      const { date, skillId } = action.payload;
      const existingLog = state.activityLog[date] || { skills: [] };
      const currentSkills = existingLog.skills;
      
      const newSkills = currentSkills.includes(skillId)
        ? currentSkills.filter(id => id !== skillId)
        : [...currentSkills, skillId];
        
      return {
        ...state,
        activityLog: {
          ...state.activityLog,
          [date]: { ...existingLog, skills: newSkills }
        }
      };
    }

    default:
      return state;
  }
};
