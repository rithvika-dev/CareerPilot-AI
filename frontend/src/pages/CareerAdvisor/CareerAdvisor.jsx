import React, { useState, useEffect, useRef } from 'react';
import { Compass, Sparkles, ArrowRight, RefreshCw, Briefcase, Zap } from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import { careersData } from '../../data/dummyData';

export default function CareerAdvisor({ onNavigateToTab }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    major: '',
    interest: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [aiReport, setAiReport] = useState(null);
  
  const chatEndRef = useRef(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [step, loading, results]);

  const handleSelectOption = (field, value) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
    setStep(prev => prev + 1);
  };

  // Simulate AI evaluation & Call backend if available
  useEffect(() => {
    if (step === 4) {
      setLoading(true);
      
      // Step A: Load standard static matched careers (so UI buttons work)
      let matchedCareers = [];
      if (answers.interest === 'Web Development') {
        matchedCareers = careersData.filter(c => c.id === 'frontend-developer' || c.id === 'ui-ux-designer');
      } else if (answers.interest === 'AI & Machine Learning') {
        matchedCareers = careersData.filter(c => c.id === 'ai-engineer');
      } else if (answers.interest === 'Cloud & Deployments') {
        matchedCareers = careersData.filter(c => c.id === 'devops-engineer' || c.id === 'frontend-developer');
      } else {
        matchedCareers = [careersData[0], careersData[2]];
      }
      setResults(matchedCareers);

      // Step B: Call backend API `/api/career-advice`
      import('../../config').then(({ API_BASE_URL }) => {
        fetch(`${API_BASE_URL}/api/career-advice`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            degree: answers.major,
            branch: answers.major,
            year: '3rd Year',
            current_skills: ['HTML', 'CSS', 'JavaScript'],
            target_role: answers.interest,
            experience_level: answers.experience,
            interests: [answers.interest]
          })
        })
        .then(res => {
          if (!res.ok) throw new Error('API failed');
          return res.json();
        })
        .then(data => {
          setAiReport(data);
          setLoading(false);
        })
        .catch(err => {
          console.warn('Backend unavailable, falling back to simulated analysis:', err);
          // Set simulated AI report fallback
          setAiReport({
            career_assessment: "Highly suited for transition! Based on your major in " + answers.major + " and interest in " + answers.interest + ", focusing on building hands-on projects will accelerate your hiring potential.",
            current_strengths: [answers.major, "Analytical Thinking"],
            missing_skills: ["System Design", "Production Architecture"],
            learning_priorities: ["Foundational Syntax", "Frameworks Integration", "Deployment Platforms"],
            next_steps: ["Build a portfolio application", "Begin mock interviews", "Prepare core resume references"],
            suggested_projects: []
          });
          setLoading(false);
        });
      });
    }
  }, [step]);

  const resetAdvisor = () => {
    setAnswers({ major: '', interest: '', experience: '' });
    setResults([]);
    setAiReport(null);
    setStep(1);
    setLoading(false);
  };

  return (
    <div className="advisor-container">
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Compass size={24} style={{ color: 'var(--accent-blue)' }} />
          <h3 style={{ fontSize: '1.25rem' }}>AI Career Matchmaker</h3>
        </div>
        <p style={{ fontSize: '0.95rem', marginBottom: '24px' }}>
          Answer a few quick questions about your studies, passions, and background to unlock tailored career recommendations.
        </p>

        {/* Chat System Viewport */}
        <div className="advisor-chat-box glass-panel">
          {/* Question 1 */}
          <div className="chat-bubble chat-bubble-system">
            👋 Hello! I am your AI career advisor. Let's find your ideal path. What is your major or field of study?
          </div>

          {answers.major && (
            <div className="chat-bubble chat-bubble-user">{answers.major}</div>
          )}

          {/* Question 2 */}
          {step >= 2 && (
            <div className="chat-bubble chat-bubble-system">
              Excellent! Which tech topic excites you the most in your studies?
            </div>
          )}

          {answers.interest && (
            <div className="chat-bubble chat-bubble-user">{answers.interest}</div>
          )}

          {/* Question 3 */}
          {step >= 3 && (
            <div className="chat-bubble chat-bubble-system">
              Perfect. How would you describe your current software development experience?
            </div>
          )}

          {answers.experience && (
            <div className="chat-bubble chat-bubble-user">{answers.experience}</div>
          )}

          {/* Loading Animation */}
          {loading && (
            <div className="chat-bubble chat-bubble-system" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Sparkles size={16} className="skeleton-pulse" style={{ color: 'var(--accent-purple)' }} />
                <span>CareerPilot AI is matching your skills...</span>
              </div>
              <Skeleton type="text" count={3} />
            </div>
          )}

          {/* Final Match Alert */}
          {step === 4 && !loading && (
            <div className="chat-bubble chat-bubble-system">
              🎉 I have completed your analysis! Based on your profile, I found <strong>{results.length} paths</strong> matching your interests. Review the details below.
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Interactive Options Area */}
        <div className="advisor-options">
          {step === 1 && (
            ['Computer Science', 'Data Science & Analytics', 'Information Technology', 'Self-Taught / Other'].map(opt => (
              <button 
                key={opt}
                onClick={() => handleSelectOption('major', opt)}
                className="option-pill"
              >
                {opt}
              </button>
            ))
          )}

          {step === 2 && (
            ['Web Development', 'AI & Machine Learning', 'Cloud & Deployments', 'Design & UI/UX'].map(opt => (
              <button 
                key={opt}
                onClick={() => handleSelectOption('interest', opt)}
                className="option-pill"
              >
                {opt}
              </button>
            ))
          )}

          {step === 3 && (
            ['Beginner (No coding projects yet)', 'Intermediate (Built minor web/class projects)', 'Advanced (Internship or complex portfolio apps)'].map(opt => (
              <button 
                key={opt}
                onClick={() => handleSelectOption('experience', opt)}
                className="option-pill"
              >
                {opt}
              </button>
            ))
          )}

          {step === 4 && !loading && (
            <Button variant="secondary" onClick={resetAdvisor}>
              <RefreshCw size={16} /> Retake Assessment
            </Button>
          )}
        </div>
      </Card>

      {/* AI Detailed Assessment Card */}
      {step === 4 && !loading && aiReport && (
        <Card featured={true} className="ai-report-card" style={{ marginBottom: '24px', border: '1px solid rgba(139, 92, 246, 0.3)', background: 'rgba(139, 92, 246, 0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Sparkles size={24} style={{ color: 'var(--accent-purple)' }} />
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>AI Career Matchmaker - Detailed Analysis</h3>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <h5 className="details-column-title" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Executive Career Assessment</h5>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>{aiReport.career_assessment}</p>
          </div>

          <div className="grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
            <div>
              <h5 className="details-column-title" style={{ color: 'var(--accent-blue)', marginBottom: '8px' }}>Your Core Strengths</h5>
              <ul className="details-bullets" style={{ paddingLeft: '4px' }}>
                {aiReport.current_strengths?.map((str, idx) => (
                  <li key={idx} style={{ fontSize: '0.9rem', marginBottom: '4px', listStyleType: 'none' }}>✓ {str}</li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="details-column-title" style={{ color: 'var(--accent-red)', marginBottom: '8px' }}>Key Gaps to Address</h5>
              <ul className="details-bullets" style={{ paddingLeft: '4px' }}>
                {aiReport.missing_skills?.map((gap, idx) => (
                  <li key={idx} style={{ fontSize: '0.9rem', marginBottom: '4px', listStyleType: 'none' }}>⚠ {gap}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid-2" style={{ gap: '20px' }}>
            <div>
              <h5 className="details-column-title" style={{ color: 'var(--accent-orange)', marginBottom: '8px' }}>Learning Priorities</h5>
              <ol style={{ paddingLeft: '20px', margin: 0, fontSize: '0.9rem' }}>
                {aiReport.learning_priorities?.map((prio, idx) => (
                  <li key={idx} style={{ marginBottom: '6px' }}>{prio}</li>
                ))}
              </ol>
            </div>

            <div>
              <h5 className="details-column-title" style={{ color: 'var(--accent-green)', marginBottom: '8px' }}>Actionable Next Steps</h5>
              <ul className="details-bullets" style={{ paddingLeft: '4px' }}>
                {aiReport.next_steps?.map((nxtStep, idx) => (
                  <li key={idx} style={{ fontSize: '0.9rem', marginBottom: '4px', listStyleType: 'none' }}>→ {nxtStep}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Results Rendering */}
      {step === 4 && !loading && results.length > 0 && (
        <div className="advisor-results-panel">
          <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Briefcase size={20} style={{ color: 'var(--accent-purple)' }} /> Tailored Career Recommendations
          </h3>

          <div className="grid-2">
            {results.map((career) => (
              <Card key={career.id} featured={true} className="career-result-card">
                <div className="career-card-header">
                  <h4 style={{ fontSize: '1.2rem' }}>{career.title}</h4>
                  <span className="career-match-badge">{career.matchScore}% Match</span>
                </div>
                
                <p style={{ fontSize: '0.9rem' }}>{career.description}</p>

                <div className="career-meta-row">
                  <div className="career-meta-item">
                    <span className="career-meta-label">Est. Salary</span>
                    <span className="career-meta-val">{career.salaryRange}</span>
                  </div>
                  <div className="career-meta-item">
                    <span className="career-meta-label">Job Growth</span>
                    <span className="career-meta-val" style={{ color: 'var(--accent-green)' }}>{career.growthRate}</span>
                  </div>
                  <div className="career-meta-item">
                    <span className="career-meta-label">Market Demand</span>
                    <span className="career-meta-val">{career.demandLevel}</span>
                  </div>
                </div>

                <div>
                  <h5 style={{ fontSize: '0.9rem', marginBottom: '8px', color: 'var(--text-primary)' }}>Key Recommended Skills:</h5>
                  <div className="career-skills-list">
                    {career.skills.slice(0, 5).map(skill => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                  <Button 
                    variant="primary" 
                    onClick={() => onNavigateToTab('roadmap', career.id)}
                    style={{ flex: 1, padding: '10px 16px', fontSize: '0.85rem' }}
                  >
                    Get Roadmap <ArrowRight size={14} />
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => onNavigateToTab('skillgap', career.id)}
                    style={{ flex: 1, padding: '10px 16px', fontSize: '0.85rem' }}
                  >
                    Analyze Gaps
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
