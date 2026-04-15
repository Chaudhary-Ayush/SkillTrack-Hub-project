import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { FiCpu, FiLoader } from 'react-icons/fi';

const AIRecommendations = () => {
  const { state } = usePlanner();
  const { classes, exams, skills } = state;
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generatePlan = async () => {
    setLoading(true);
    setError('');
    
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
        // Fallback to mock data if no key is provided
        await new Promise(resolve => setTimeout(resolve, 1500));
        setRecommendation("Mock AI Strategy (No API Key Provided):\n\n- Prioritize your upcoming exams. Break the syllabus into chunks and study a bit every day.\n- Review your most recent class notes each evening.\n- Dedicate some time this weekend to progress on your listed skills.\n\n(Note: To get real, personalized recommendations based on your actual schedule, add your VITE_GEMINI_API_KEY to the .env file and restart the development server.)");
        setLoading(false);
        return;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `
        As an AI Study Planner, create a brief, actionable weekly study plan based on my schedule:
        Classes: ${JSON.stringify(classes)}
        Exams: ${JSON.stringify(exams)}
        Skills to learn: ${JSON.stringify(skills)}
        
        Keep it under 300 words. Highlight what needs immediate attention due to approaching exams. 
        Note: DO NOT use markdown bold/italic tags like **, just structure it nicely with newlines or basic characters like -, >, etc.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      setRecommendation(response.text());
    } catch (err) {
      setError(err.message || "Failed to generate recommendation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel">
      <div className="flex justify-between items-center mb-4">
        <h2 className="flex items-center gap-2 text-gradient"><FiCpu /> AI Study Advisor</h2>
        <button className="btn btn-primary" onClick={generatePlan} disabled={loading}>
          {loading ? <><FiLoader className="animate-spin" /> Analyzing...</> : 'Generate Strategy'}
        </button>
      </div>

      {error && <div className="p-4 rounded-md mt-4" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{error}</div>}

      {recommendation ? (
        <div className="mt-4 p-6" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--border-glass)', lineHeight: '1.6' }}>
          {recommendation.split('\n').map((line, i) => (
            <p key={i} className="mb-2" style={{ whiteSpace: 'pre-wrap' }}>{line}</p> 
          ))}
        </div>
      ) : (
        !loading && !error && (
          <p className="text-secondary mt-4">Generate an AI-curated study strategy based on your exams, skills and timetable.</p>
        )
      )}
    </div>
  );
};

export default AIRecommendations;
