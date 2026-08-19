import React, { useState, useEffect } from 'react';
import { TrendingUp, CheckCircle2, AlertCircle, Sparkles, BookOpen } from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import { skillAnalysisRoles } from '../../data/dummyData';

export default function SkillGap({ targetRoleId = 'frontend-developer', onNavigateToTab }) {
  const [selectedRole, setSelectedRole] = useState(targetRoleId);
  const [userSkills, setUserSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const roleDetails = skillAnalysisRoles[selectedRole];

  // Set default skills on role change
  useEffect(() => {
    if (roleDetails) {
      setLoading(true);
      setUserSkills(roleDetails.defaultUserSkills);
      setAiInsights(null); // Clear previous AI analysis
      const timer = setTimeout(() => {
        setLoading(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [selectedRole]);

  // Support props navigation
  useEffect(() => {
    if (targetRoleId && skillAnalysisRoles[targetRoleId]) {
      setSelectedRole(targetRoleId);
    }
  }, [targetRoleId]);

  const toggleSkill = (skillName) => {
    setUserSkills(prev => 
      prev.includes(skillName) 
        ? prev.filter(s => s !== skillName)
        : [...prev, skillName]
    );
  };

  const fetchAiInsights = () => {
    setAiLoading(true);
    
    // Resolve friendly name for target role
    let friendlyRole = "Software Engineer";
    if (selectedRole === 'frontend-developer') friendlyRole = "Frontend React Developer";
    else if (selectedRole === 'ai-engineer') friendlyRole = "AI & Machine Learning Engineer";
    else if (selectedRole === 'devops-engineer') friendlyRole = "Cloud & DevOps Engineer";

    import('../../config').then(({ API_BASE_URL }) => {
      fetch(`${API_BASE_URL}/api/skill-gap`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          current_skills: userSkills,
          target_role: friendlyRole,
          experience_level: 'Entry Level'
        })
      })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(data => {
        setAiInsights(data);
        setAiLoading(false);
      })
      .catch(err => {
        console.warn('Backend unavailable, falling back to simulated insights:', err);
        setAiInsights({
          gap_analysis: "Your foundational knowledge is solid! Based on your selected profile, the primary gaps relate to production environments, testing coverage, and deployment infrastructure. Prioritizing CI-CD pipelines and automated testing will make you highly competitive.",
          missing_skills: [
            {
              name: "Continuous Integration / CD",
              description: "Automated pipelines are essential for modern software deployments.",
              priority: "High",
              recommended_resource: "GitHub Actions Tutorial or AWS CodePipeline course"
            },
            {
              name: "Unit & Integration Testing",
              description: "Ensures code quality and reduces regressions.",
              priority: "Medium",
              recommended_resource: "Jest / React Testing Library docs"
            }
          ]
        });
        setAiLoading(false);
      });
    });
  };

  const calculateScore = () => {
    if (!roleDetails) return 0;
    const requiredList = roleDetails.requiredSkills;
    const matchedCount = requiredList.filter(s => userSkills.includes(s.name)).length;
    return Math.round((matchedCount / requiredList.length) * 100);
  };

  const getSkillsByStatus = () => {
    if (!roleDetails) return { matched: [], missing: [] };
    
    const matched = [];
    const missing = [];

    roleDetails.requiredSkills.forEach(skill => {
      if (userSkills.includes(skill.name)) {
        matched.push(skill);
      } else {
        missing.push(skill);
      }
    });

    return { matched, missing };
  };

  const { matched, missing } = getSkillsByStatus();
  const matchPercentage = calculateScore();

  // SVG parameters for radial progress circle
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (matchPercentage / 100) * circumference;

  return (
    <div className="skill-gap-container" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Configuration bar */}
      <Card className="role-selector-card">
        <div className="role-select-bar">
          <TrendingUp size={24} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
          <h3 style={{ fontSize: '1.25rem', marginRight: '12px' }}>Target Career Role:</h3>
          <select 
            className="form-select"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="frontend-developer">Frontend React Developer</option>
            <option value="ai-engineer">AI & Machine Learning Engineer</option>
            <option value="devops-engineer">Cloud & DevOps Engineer</option>
          </select>
        </div>
        <p style={{ fontSize: '0.9rem' }}>
          Select your goal role and click skills to toggle what you already know. The system will dynamically calculate your readiness.
        </p>
      </Card>

      {loading ? (
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <Sparkles size={16} className="skeleton-pulse" style={{ color: 'var(--accent-purple)' }} />
            <span>Recalculating skill dependencies...</span>
          </div>
          <div className="skill-gap-split">
            <Skeleton type="text" count={6} />
            <Skeleton type="title" count={2} />
          </div>
        </Card>
      ) : (
        roleDetails && (
          <div className="skill-gap-split">
            {/* Left Column: Skill Toggles */}
            <div className="skills-config-panel">
              <Card>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Verify Your Tech Stack</h4>
                <div className="interactive-skills-list">
                  {roleDetails.requiredSkills.map(skill => {
                    const hasSkill = userSkills.includes(skill.name);
                    return (
                      <div 
                        key={skill.name}
                        className={`skill-toggle-row ${hasSkill ? 'has-skill' : ''}`}
                        onClick={() => toggleSkill(skill.name)}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{skill.name}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Level: {skill.level} | {skill.category}
                          </span>
                        </div>
                        <div className="skill-indicator-checkbox">
                          {hasSkill && <span style={{ fontSize: '0.75rem' }}>✓</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Right Column: Analytics & Missing Gaps */}
            <div className="gap-results-panel">
              {/* Score Circular Panel */}
              <Card style={{ padding: '24px' }}>
                <div className="score-radial-container">
                  <div className="radial-chart-wrapper">
                    <svg className="radial-svg" width="100" height="100">
                      {/* Background circle */}
                      <circle 
                        cx="50" 
                        cy="50" 
                        r={radius} 
                        fill="transparent" 
                        stroke="rgba(255,255,255,0.05)" 
                        strokeWidth="8"
                      />
                      {/* Active progress path */}
                      <circle 
                        cx="50" 
                        cy="50" 
                        r={radius} 
                        fill="transparent" 
                        stroke="var(--accent-blue)" 
                        strokeWidth="8"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                      />
                    </svg>
                    <span className="radial-percentage">{matchPercentage}%</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <h4 style={{ fontSize: '1.25rem' }}>Readiness Score</h4>
                    <p style={{ fontSize: '0.9rem' }}>
                      {matchPercentage >= 70 
                        ? 'Great progress! You are nearly ready for associate roles.' 
                        : 'Keep learning! Focus on the remaining high-importance skill items.'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* AI Analysis Control Block */}
              <div style={{ margin: '16px 0' }}>
                {!aiInsights && !aiLoading && (
                  <Button 
                    variant="primary" 
                    onClick={fetchAiInsights} 
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  >
                    <Sparkles size={16} /> Analyze Tech Stack Gaps with AI
                  </Button>
                )}

                {aiLoading && (
                  <Card>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <Sparkles size={16} className="skeleton-pulse" style={{ color: 'var(--accent-purple)' }} />
                      <span>Evaluating target prerequisites and resource matching...</span>
                    </div>
                    <Skeleton type="text" count={3} />
                  </Card>
                )}

                {aiInsights && !aiLoading && (
                  <Card featured={true} style={{ border: '1px solid rgba(139, 92, 246, 0.25)', background: 'rgba(139, 92, 246, 0.03)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <Sparkles size={18} style={{ color: 'var(--accent-purple)' }} />
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 'bold' }}>AI Gap Analysis Insights</h4>
                    </div>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.45', marginBottom: '16px' }}>{aiInsights.gap_analysis}</p>
                    
                    {aiInsights.missing_skills && aiInsights.missing_skills.length > 0 && (
                      <div>
                        <h5 style={{ fontSize: '0.85rem', marginBottom: '8px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Target Action Priorities</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {aiInsights.missing_skills.map((skill, sIdx) => (
                            <div key={sIdx} style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', borderLeft: '3px solid var(--accent-purple)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{skill.name}</span>
                                <span className={`difficulty-badge ${skill.priority?.toLowerCase() === 'high' ? 'advanced' : 'beginner'}`} style={{ fontSize: '0.7rem', padding: '2px 6px' }}>
                                  {skill.priority} Priority
                                </span>
                              </div>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>{skill.description}</p>
                              <div style={{ fontSize: '0.75rem', color: 'var(--accent-blue)' }}>
                                <strong>Resource:</strong> {skill.recommended_resource}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                      <Button variant="secondary" onClick={() => setAiInsights(null)} style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                        Clear Insights
                      </Button>
                    </div>
                  </Card>
                )}
              </div>

              {/* Matched vs Missing grids */}
              <div className="gap-cards-container">
                {/* Matched Panel */}
                <Card className="gap-skill-status-card">
                  <h5 className="gap-card-title">
                    <CheckCircle2 className="bullet-icon-check" size={18} />
                    <span>Skills Acquired ({matched.length})</span>
                  </h5>
                  {matched.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No skills selected yet. Click skills on the left side menu to toggle.</p>
                  ) : (
                    <ul className="gap-bullets">
                      {matched.map(skill => (
                        <li key={skill.name} className="gap-bullet-item">
                          <span style={{ color: 'var(--accent-green)', fontSize: '0.8rem' }}>●</span>
                          <span>{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>

                {/* Missing Panel */}
                <Card className="gap-skill-status-card">
                  <h5 className="gap-card-title">
                    <AlertCircle className="bullet-icon-alert" size={18} />
                    <span>Key Deficiencies ({missing.length})</span>
                  </h5>
                  {missing.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--accent-green)' }}>Perfect match! You have acquired all core tech stack requisites.</p>
                  ) : (
                    <ul className="gap-bullets">
                      {missing.map(skill => (
                        <li key={skill.name} className="gap-bullet-item">
                          <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem' }}>●</span>
                          <span>{skill.name} ({skill.level})</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </div>

              {missing.length > 0 && (
                <Card style={{ border: '1px solid rgba(139, 92, 246, 0.25)', background: 'rgba(139, 92, 246, 0.04)' }}>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <BookOpen size={24} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                    <div>
                      <h5 style={{ fontSize: '1rem', marginBottom: '6px' }}>Bridge the Gap</h5>
                      <p style={{ fontSize: '0.85rem', marginBottom: '12px' }}>
                        To close these missing items, we recommend generating a dedicated roadmap centered on <strong>{missing[0].name}</strong>.
                      </p>
                      <Button 
                        variant="secondary" 
                        onClick={() => onNavigateToTab('roadmap', selectedRole)}
                        style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                      >
                        Navigate to Roadmap
                      </Button>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
}
