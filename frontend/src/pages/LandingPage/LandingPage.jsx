import React from 'react';
import { 
  Compass, 
  TrendingUp, 
  Map, 
  Code, 
  UserCheck, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import Button from '../../components/Button/Button';
import Card from '../../components/Card/Card';

export default function LandingPage({ onGetStarted }) {
  const landingFeatures = [
    {
      title: 'AI Career Advisor',
      desc: 'Discover paths tailored to your specific strengths, technical interests, and professional aspirations.',
      icon: Compass
    },
    {
      title: 'Skill Gap Analyzer',
      desc: 'Compare your current technologies against modern engineering requirements to pinpoint what to learn next.',
      icon: TrendingUp
    },
    {
      title: 'Learning Roadmap',
      desc: 'Follow personalized, step-by-step visual learning curriculums with curated student resources.',
      icon: Map
    },
    {
      title: 'Project Generator',
      desc: 'Generate customized resume-building projects matching your tech stack, expertise levels, and goals.',
      icon: Code
    },
    {
      title: 'Interview Coach',
      desc: 'Practice technical flashcard interviews and receive detailed criteria checklists and scoring.',
      icon: UserCheck
    }
  ];

  return (
    <div className="landing-container">
      {/* Decorative Glow Elements */}
      <div className="glow-sphere glow-sphere-1" />
      <div className="glow-sphere glow-sphere-2" />

      {/* Header */}
      <header className="landing-header">
        <div className="landing-logo">
          <div className="logo-icon">🚀</div>
          <span className="logo-text">CareerPilot</span>
        </div>
        <Button variant="secondary" onClick={onGetStarted}>
          Launch App
        </Button>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <h1 className="hero-tagline">
          Navigate Your Tech Career with <span className="gradient-text">AI Guidance</span>
        </h1>
        <p className="hero-explanation">
          CareerPilot is an interactive dashboard helping college students bridge the gap from classroom to industry. Generate roadmaps, spot skill deficiencies, build projects, and practice interviews.
        </p>
        <div className="hero-cta">
          <Button onClick={onGetStarted}>
            Get Started Free <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      {/* Features Overview */}
      <section className="landing-features">
        <h2 className="features-title">Core Pilot Modules</h2>
        
        <div className="grid-3" style={{ gap: '32px' }}>
          {landingFeatures.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <Card 
                key={index} 
                className="feature-landing-card"
                featured={index === 0}
              >
                <div className="feature-icon-wrapper">
                  <Icon size={24} />
                </div>
                <h3 className="feature-card-title">{feat.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{feat.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>© {new Date().getFullYear()} CareerPilot. Built for college developers. All rights reserved.</p>
      </footer>
    </div>
  );
}
