import React, { useState, useEffect } from 'react';
import { UserCheck, Sparkles, AlertCircle, ChevronLeft, ChevronRight, HelpCircle, Check } from 'lucide-react';
import Card from '../../components/Card/Card';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import { interviewQuestionsData } from '../../data/dummyData';

export default function InterviewCoach() {
  const [topic, setTopic] = useState('All');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [aiScore, setAiScore] = useState(0);

  // Load questions based on selected topic from API if available
  useEffect(() => {
    setLoading(true);
    
    import('../../config').then(({ API_BASE_URL }) => {
      fetch(`${API_BASE_URL}/api/interview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_role: 'Software Developer',
          technology: topic === 'All' ? 'Full Stack Web Development' : topic,
          difficulty: 'Medium',
          question_count: 3
        })
      })
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(data => {
        const mappedQuestions = data.questions.map((q, idx) => ({
          id: q.id || idx,
          topic: topic === 'All' ? 'General Tech' : topic,
          difficulty: 'Medium',
          question: q.question,
          modelAnswer: q.sample_answer,
          keyPoints: q.expected_answer_points || []
        }));
        setQuestions(mappedQuestions);
        setCurrentIndex(0);
        setUserAnswer('');
        setShowFeedback(false);
        setLoading(false);
      })
      .catch(err => {
        console.warn('Backend unavailable, falling back to static interview questions:', err);
        const filtered = topic === 'All' 
          ? interviewQuestionsData 
          : interviewQuestionsData.filter(q => q.topic.toLowerCase() === topic.toLowerCase());
        
        setQuestions(filtered);
        setCurrentIndex(0);
        setUserAnswer('');
        setShowFeedback(false);
        setLoading(false);
      });
    });
  }, [topic]);

  const handleAnswerSubmit = () => {
    if (!userAnswer.trim()) return;

    setLoading(true);
    const timer = setTimeout(() => {
      // Calculate a pseudo-realistic grade based on length of response and presence of key words
      const text = userAnswer.toLowerCase();
      const currentQuestion = questions[currentIndex];
      let keywordsCount = 0;
      
      const keywordsToMatch = currentQuestion.topic.toLowerCase() === 'react' 
        ? ['cache', 'memo', 'render', 'equality', 'hook']
        : ['coercion', 'equality', 'type', 'compare', 'value'];

      keywordsToMatch.forEach(kw => {
        if (text.includes(kw)) keywordsCount++;
      });

      // Grade math
      const baseGrade = 60;
      const lengthBonus = Math.min(20, Math.floor(text.length / 15));
      const keywordBonus = keywordsCount * 5;
      const finalGrade = Math.min(100, baseGrade + lengthBonus + keywordBonus);

      setAiScore(finalGrade);
      setLoading(false);
      setShowFeedback(true);
    }, 1800);

    return () => clearTimeout(timer);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserAnswer('');
      setShowFeedback(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setUserAnswer('');
      setShowFeedback(false);
    }
  };

  const activeQuestion = questions[currentIndex];

  return (
    <div className="coach-container">
      {/* Configuration row */}
      <div className="coach-config-row">
        <select 
          className="form-select"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="All">All Interview Topics</option>
          <option value="React">React Framework</option>
          <option value="JavaScript">Vanilla JavaScript</option>
          <option value="Web Performance">Web Performance</option>
          <option value="DevOps">Cloud & DevOps</option>
        </select>
      </div>

      {questions.length === 0 ? (
        <Card>
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <AlertCircle size={36} style={{ color: 'var(--accent-red)', marginBottom: '16px' }} />
            <h4>No Questions Found</h4>
            <p style={{ fontSize: '0.9rem' }}>Try choosing another topic filter above.</p>
          </div>
        </Card>
      ) : (
        activeQuestion && (
          <div className="interview-workspace">
            {/* Left Box: Question Card */}
            <Card className="question-panel" featured={true}>
              <div className="question-label-row">
                <span className="section-label" style={{ color: 'var(--accent-blue)' }}>
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="question-difficulty">
                  Topic: {activeQuestion.topic} | Difficulty: {activeQuestion.difficulty}
                </span>
              </div>

              <h3 className="question-text">{activeQuestion.question}</h3>

              <div className="response-area-container">
                <label className="form-label" style={{ fontSize: '0.85rem' }}>Your Technical Answer:</label>
                <textarea 
                  className="response-textarea" 
                  placeholder="Type your detailed explanation or logic outline here..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={loading || showFeedback}
                />
              </div>

              <div className="question-navigation-row">
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button 
                    variant="secondary" 
                    onClick={handlePrev}
                    disabled={currentIndex === 0 || loading}
                    style={{ padding: '8px 12px' }}
                  >
                    <ChevronLeft size={16} /> Prev
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={handleNext}
                    disabled={currentIndex === questions.length - 1 || loading}
                    style={{ padding: '8px 12px' }}
                  >
                    Next <ChevronRight size={16} />
                  </Button>
                </div>

                {!showFeedback && !loading && (
                  <Button 
                    onClick={handleAnswerSubmit}
                    disabled={!userAnswer.trim()}
                    style={{ minWidth: '150px' }}
                  >
                    <UserCheck size={16} /> Submit Answer
                  </Button>
                )}
              </div>
            </Card>

            {/* Simulated loading screen */}
            {loading && (
              <Card>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Sparkles size={16} className="skeleton-pulse" style={{ color: 'var(--accent-purple)' }} />
                  <span>AI evaluation engine is rating response parameters...</span>
                </div>
                <Skeleton type="title" />
                <Skeleton type="text" count={3} />
              </Card>
            )}

            {/* Right Box: AI Feedback Card */}
            {showFeedback && !loading && (
              <Card className="feedback-panel">
                <div className="feedback-score-section">
                  <div className="feedback-score-radial">{aiScore}%</div>
                  <div>
                    <h4 className="feedback-score-meta-title">AI Performance Rating</h4>
                    <p style={{ fontSize: '0.85rem' }}>
                      {aiScore >= 80 ? 'Excellent details covered!' : 'Review the model answers to see what you missed.'}
                    </p>
                  </div>
                </div>

                {/* Ideal Solution block */}
                <div className="model-answer-section">
                  <span className="section-label">Model Solution Guide</span>
                  <div className="model-answer-text">{activeQuestion.modelAnswer}</div>
                </div>

                {/* Key Points Checklist */}
                <div>
                  <span className="section-label" style={{ display: 'block', marginBottom: '12px' }}>Evaluation Checklist</span>
                  <ul className="keypoints-list">
                    {activeQuestion.keyPoints.map((point, pIdx) => (
                      <li key={pIdx} className="keypoint-item">
                        <Check size={14} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            )}
          </div>
        )
      )}
    </div>
  );
}
