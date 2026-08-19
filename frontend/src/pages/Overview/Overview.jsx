import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Compass, 
  TrendingUp, 
  Map, 
  Code, 
  UserCheck 
} from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';

export default function Overview({ onNavigateToTab }) {
  const quickActions = [
    {
      title: 'Find Your Path',
      desc: 'Take the Career Advisor assessment to unlock recommendations.',
      icon: Compass,
      tab: 'advisor',
      btnText: 'Open Advisor'
    },
    {
      title: 'Analyze Tech Stack',
      desc: 'Identify which languages and libraries you need to study next.',
      icon: TrendingUp,
      tab: 'skillgap',
      btnText: 'Start Scanning'
    },
    {
      title: 'Practice Interviewing',
      desc: 'Solve technical flashcard questions under simulated feedback.',
      icon: UserCheck,
      tab: 'coach',
      btnText: 'Start Coach'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Welcome Banner */}
      <Card 
        featured={true} 
        style={{ 
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)', 
          border: '1px solid rgba(99, 102, 241, 0.2)' 
        }}
      >
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ background: 'var(--accent-gradient)', padding: '12px', borderRadius: '12px', color: 'white' }}>
            <Sparkles size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '6px' }}>Welcome Back, Pilot! 👩‍💻</h3>
            <p style={{ fontSize: '0.95rem' }}>
              Your career guidance command dashboard is ready. Begin by taking the assessment or practicing interview prep.
            </p>
          </div>
        </div>
      </Card>

      {/* Main Stats Summary Cards */}
      <div className="grid-3">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>ACTIVE PATHWAY</span>
            <Compass size={18} style={{ color: 'var(--accent-blue)' }} />
          </div>
          <h4 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Frontend React Dev</h4>
          <span style={{ fontSize: '0.85rem', color: 'var(--accent-green)', fontWeight: 'bold' }}>✓ Core Selected</span>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>READINESS RATE</span>
            <TrendingUp size={18} style={{ color: 'var(--accent-purple)' }} />
          </div>
          <h4 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>44% Completed</h4>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>4 out of 9 skills checked</span>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>MOCK QUESTIONS RUN</span>
            <UserCheck size={18} style={{ color: 'var(--accent-orange)' }} />
          </div>
          <h4 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>4 Questions Loaded</h4>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ready for evaluation</span>
        </Card>
      </div>

      {/* Recommended Task Panel */}
      <Card style={{ border: '1px solid rgba(245, 158, 11, 0.2)', background: 'rgba(245, 158, 11, 0.02)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>🔥 Next Recommended Action</h4>
            <p style={{ fontSize: '0.88rem' }}>
              Study <strong>JavaScript ES6+ Syntax</strong> in your active learning roadmap or try out the <strong>Markdown Platform</strong> code project.
            </p>
          </div>
          <Button 
            variant="secondary" 
            onClick={() => onNavigateToTab('roadmap')}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            Go to Roadmap <ArrowRight size={14} />
          </Button>
        </div>
      </Card>

      {/* Quick Action Navigation Grid */}
      <div>
        <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '18px' }}>Explore Pilot Features</h3>
        <div className="grid-3">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Card key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifycontent: 'center', color: 'var(--accent-blue)' }}>
                  <Icon size={20} style={{ margin: 'auto' }} />
                </div>
                <h4 style={{ fontSize: '1.1rem' }}>{action.title}</h4>
                <p style={{ fontSize: '0.85rem', flex: 1 }}>{action.desc}</p>
                <Button 
                  variant="secondary" 
                  onClick={() => onNavigateToTab(action.tab)}
                  style={{ width: '100%', padding: '8px 12px', fontSize: '0.8rem' }}
                >
                  {action.btnText}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
