import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { plannerReducer, initialState } from './plannerReducer';

const PlannerContext = createContext();

export const usePlanner = () => {
  return useContext(PlannerContext);
};

export const PlannerProvider = ({ children }) => {
  const [state, dispatch] = useReducer(plannerReducer, initialState, (initial) => {
    const saved = localStorage.getItem('studyPlannerData');
    if (saved) {
      try {
        return { ...initial, ...JSON.parse(saved) };
      } catch (e) {
        console.error("Local storage decode error", e);
        return initial;
      }
    }
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('studyPlannerData', JSON.stringify(state));
  }, [state]);

  return (
    <PlannerContext.Provider value={{ state, dispatch }}>
      {children}
    </PlannerContext.Provider>
  );
};
