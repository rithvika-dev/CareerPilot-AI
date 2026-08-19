import React, { useState, useEffect } from 'react';
import { Map, CheckCircle2, Circle, ExternalLink, Sparkles, Award } from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import { roadmapsData } from '../../data/dummyData';

export default function Roadmap({ targetRoleId = 'frontend-developer' }) {
  const [selectedRole, setSelectedRole] = useState(targetRoleId);
  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load roadmap data
  useEffect(() => {
    let friendlyRole = "Software Engineer";
    if (selectedRole === 'frontend-developer') friendlyRole = "Frontend React Developer";
    else if (selectedRole === 'ai-engineer') friendlyRole = "AI & Machine Learning Engineer";

    setLoading(true);

    import('../../config').then(({ API_BASE_URL }) => {
      fetch(`${API_BASE_URL}/api/roadmap`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_role: friendlyRole,
          current_skills: [],
          available_hours_per_week: 15,
          duration: '3 months'
        })
      })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(data => {
        // Map backend response fields to UI state fields
        const mappedPhases = data.phases.map(p => ({
          phase: p.phase_name,
          weeks: p.duration,
          description: p.description,
          topics: p.topics.map(t => ({ title: t, completed: false })),
          resources: (p.hands_on_projects || []).map(proj => ({ name: `Project: ${proj}`, url: '#' }))
        }));
        setRoadmap(mappedPhases);
        setLoading(false);
      })
      .catch(err => {
        console.warn('Backend unavailable, falling back to static roadmap:', err);
        const roleKey = roadmapsData[selectedRole] ? selectedRole : 'frontend-developer';
        setRoadmap(roadmapsData[roleKey]);
        setLoading(false);
      });
    });
  }, [selectedRole]);

  // Support props navigation
  useEffect(() => {
    if (targetRoleId && roadmapsData[targetRoleId]) {
      setSelectedRole(targetRoleId);
    }
  }, [targetRoleId]);

  const toggleTopic = (phaseIndex, topicTitle) => {
    setRoadmap(prevRoadmap => {
      return prevRoadmap.map((phase, pIdx) => {
        if (pIdx !== phaseIndex) return phase;
        
        return {
          ...phase,
          topics: phase.topics.map(topic => {
            if (topic.title !== topicTitle) return topic;
            return { ...topic, completed: !topic.completed };
          })
        };
      });
    });
  };

  // Calculate global completed stats
  const getCompletionStats = () => {
    let totalTopics = 0;
    let completedTopics = 0;

    roadmap.forEach(phase => {
      phase.topics.forEach(topic => {
        totalTopics++;
        if (topic.completed) completedTopics++;
      });
    });

    const percent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    return { totalTopics, completedTopics, percent };
  };

  const { totalTopics, completedTopics, percent } = getCompletionStats();

  return (
    <div className="roadmap-container">
      {/* Role selection bar */}
      <Card>
        <div className="role-select-bar">
          <Map size={24} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
          <h3 style={{ fontSize: '1.25rem', marginRight: '12px' }}>Learning Curriculum:</h3>
          <select 
            className="form-select"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="frontend-developer">Frontend React Developer</option>
            <option value="ai-engineer">AI & Machine Learning Engineer</option>
          </select>
        </div>
      </Card>

      {loading ? (
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <Sparkles size={16} className="skeleton-pulse" style={{ color: 'var(--accent-purple)' }} />
            <span>Building step-by-step tree structure...</span>
          </div>
          <Skeleton type="title" />
          <Skeleton type="text" count={6} />
        </Card>
      ) : (
        roadmap.length > 0 && (
          <>
            {/* Progress Header */}
            <Card className="roadmap-header-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h4 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award size={20} style={{ color: 'var(--accent-orange)' }} /> Overall Progress
                </h4>
                <p style={{ fontSize: '0.85rem' }}>{completedTopics} of {totalTopics} checkpoints completed</p>
              </div>

              <div className="roadmap-progress-bar-outer">
                <div 
                  className="roadmap-progress-bar-inner" 
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                {percent}%
              </div>
            </Card>

            {/* Timeline Tree */}
            <div className="timeline-tree">
              {roadmap.map((phase, phaseIdx) => {
                // Check if all topics in this phase are completed
                const allDone = phase.topics.every(t => t.completed);
                const someDone = phase.topics.some(t => t.completed);
                
                let nodeStatusClass = '';
                if (allDone) nodeStatusClass = 'completed';
                else if (someDone) nodeStatusClass = 'active';

                return (
                  <div key={phaseIdx} className={`timeline-node ${nodeStatusClass}`}>
                    <div className="timeline-dot">
                      {allDone && <span style={{ fontSize: '0.75rem', color: 'white' }}>✓</span>}
                    </div>

                    <Card className="timeline-card">
                      <div className="node-header">
                        <span className="node-weeks">{phase.weeks}</span>
                        <h4 className="node-title">{phase.phase}</h4>
                      </div>
                      <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>{phase.description}</p>

                      {/* Topics Toggle List */}
                      <div className="node-topics-grid">
                        {phase.topics.map(topic => (
                          <div 
                            key={topic.title}
                            className={`topic-row ${topic.completed ? 'completed' : ''}`}
                            onClick={() => toggleTopic(phaseIdx, topic.title)}
                          >
                            <div className="topic-meta">
                              {topic.completed ? (
                                <CheckCircle2 size={18} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
                              ) : (
                                <Circle size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                              )}
                              <span style={{ fontWeight: topic.completed ? '600' : '400', textDecoration: topic.completed ? 'line-through' : 'none', opacity: topic.completed ? 0.7 : 1 }}>
                                {topic.title}
                              </span>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {topic.completed ? 'Completed' : 'To Do'}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Resource links */}
                      <div className="node-resources">
                        <span className="section-label" style={{ fontSize: '0.75rem', marginBottom: '8px' }}>Student References & Hubs</span>
                        <div className="resources-list">
                          {phase.resources.map(res => (
                            <a 
                              key={res.name}
                              href={res.url}
                              target="_blank" 
                              rel="noreferrer"
                              className="resource-link-btn"
                            >
                              <span>{res.name}</span>
                              <ExternalLink size={12} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </>
        )
      )}
    </div>
  );
}
