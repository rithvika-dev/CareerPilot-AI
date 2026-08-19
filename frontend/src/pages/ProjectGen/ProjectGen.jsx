import React, { useState, useEffect } from 'react';
import { Code, Sparkles, Star, GitBranch, Terminal, ListChecks } from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import EmptyState from '../../components/EmptyState/EmptyState';
import { projectIdeasData } from '../../data/dummyData';

export default function ProjectGen() {
  const [difficulty, setDifficulty] = useState('All');
  const [techStack, setTechStack] = useState('');
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);

  // Load initial projects
  useEffect(() => {
    setProjects(projectIdeasData);
  }, []);

  const handleGenerate = (e) => {
    e.preventDefault();
    setLoading(true);

    const techList = techStack.split(',')
      .map(s => s.trim())
      .filter(Boolean);

    import('../../config').then(({ API_BASE_URL }) => {
      fetch(`${API_BASE_URL}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          technologies: techList.length > 0 ? techList : ['React', 'Node.js'],
          target_role: 'Software Engineer',
          difficulty: difficulty === 'All' ? 'Intermediate' : difficulty,
          interests: []
        })
      })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(data => {
        const mappedProjects = data.projects.map((p, idx) => ({
          id: `api-proj-${idx}`,
          title: p.title,
          difficulty: difficulty === 'All' ? 'Intermediate' : difficulty,
          stack: p.recommended_architecture || techStack || 'Full Stack',
          description: p.description,
          features: p.key_features || [],
          milestones: p.steps_to_build || []
        }));
        setProjects(mappedProjects);
        setLoading(false);
      })
      .catch(err => {
        console.warn('Backend unavailable, falling back to static project data filtering:', err);
        const filtered = projectIdeasData.filter(proj => {
          const matchesDiff = difficulty === 'All' || proj.difficulty.toLowerCase() === difficulty.toLowerCase();
          const stackQuery = techStack.trim().toLowerCase();
          const matchesStack = !stackQuery || proj.stack.toLowerCase().includes(stackQuery) || proj.description.toLowerCase().includes(stackQuery);
          return matchesDiff && matchesStack;
        });
        setProjects(filtered);
        setLoading(false);
      });
    });
  };

  const getDifficultyClass = (diff) => {
    switch (diff.toLowerCase()) {
      case 'beginner': return 'difficulty-badge beginner';
      case 'intermediate': return 'difficulty-badge intermediate';
      case 'advanced': return 'difficulty-badge advanced';
      default: return 'difficulty-badge';
    }
  };

  return (
    <div className="generator-container">
      {/* Header Info */}
      <div className="generator-header">
        <p style={{ fontSize: '0.95rem' }}>
          Select your target experience bracket, input a tech stack, and CareerPilot AI will compile specialized projects to reinforce your portfolio.
        </p>
      </div>

      {/* Inputs Form */}
      <Card className="generator-form-card">
        <form onSubmit={handleGenerate}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Difficulty Bracket</label>
              <select 
                className="form-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner (Classroom-grade)</option>
                <option value="Intermediate">Intermediate (Full-Stack / API)</option>
                <option value="Advanced">Advanced (CI-CD / Cloud Scaled)</option>
              </select>
            </div>

            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Technologies (e.g. React, Python, AWS)</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Type tech keywords separated by commas..."
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
              />
            </div>
          </div>

          <div className="form-cta-container">
            <Button type="submit" disabled={loading} style={{ minWidth: '180px' }}>
              <Sparkles size={16} /> {loading ? 'Compiling Ideas...' : 'Generate Projects'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Projects Area */}
      {loading ? (
        <div className="projects-list">
          {[1, 2].map(idx => (
            <Card key={idx}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Sparkles size={16} className="skeleton-pulse" style={{ color: 'var(--accent-purple)' }} />
                <span>AI is structuring a portfolio curriculum...</span>
              </div>
              <Skeleton type="title" />
              <Skeleton type="text" count={4} />
            </Card>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <EmptyState 
          icon={<Code size={36} />}
          title="No Matching Projects"
          description="We couldn't find project templates matching your exact criteria. Try resetting the tech filter or selecting 'All Levels'."
          action={
            <Button variant="secondary" onClick={() => { setDifficulty('All'); setTechStack(''); setProjects(projectIdeasData); }}>
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="projects-list">
          {projects.map((proj) => (
            <Card key={proj.id} className="project-item-card" featured={proj.difficulty === 'Advanced'}>
              <div className="project-item-header">
                <div>
                  <span className={getDifficultyClass(proj.difficulty)}>{proj.difficulty}</span>
                  <h4 className="project-title" style={{ marginTop: '8px' }}>{proj.title}</h4>
                  <span className="project-stack-tag">Stack: {proj.stack}</span>
                </div>
              </div>

              <p className="project-description">{proj.description}</p>

              {/* Grid: Core Features & Milestones */}
              <div className="project-details-grid">
                <div>
                  <h5 className="details-column-title">
                    <ListChecks size={16} className="details-icon" style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                    Key Requirements
                  </h5>
                  <ul className="details-bullets">
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx} className="details-bullet-item">
                        <span style={{ color: 'var(--accent-blue)', fontWeight: 'bold' }}>→</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="details-column-title">
                    <Terminal size={16} className="details-icon" style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                    Suggested Steps
                  </h5>
                  <ul className="details-bullets">
                    {proj.milestones.map((mil, mIdx) => (
                      <li key={mIdx} className="details-bullet-item">
                        <span style={{ color: 'var(--accent-purple)', fontWeight: 'bold' }}>{mIdx + 1}.</span>
                        <span>{mil}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
