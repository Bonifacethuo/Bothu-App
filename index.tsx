
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI, Type, Modality, LiveServerMessage } from "@google/genai";

// --- Types & Constants ---

interface AtsCvResult {
  full_text: string;
  summary_only: string;
  ats_match_score: number;
}

interface UserProfile {
  name: string;
  email: string;
  role: string;
  industry: string;
  credits: number;
  primaryCv: string;
  memberSince: string;
  hasUsedTrial: boolean;
}

interface SavedCv {
  id: string;
  name: string;
  content: string;
  date: string;
}

interface PracticeFeedback {
  clarity: number;
  confidence: number;
  relevance: number;
  betterAnswer: string;
  missingKeywords: string[];
  tips: string;
}

interface LiveSuggestion {
  isQuestion: boolean;
  primaryAnswer: string;
  starAnswer?: string;
}

type WordPreference = 'short' | 'medium' | 'detailed' | 'custom';

// Paystack global type
declare const PaystackPop: any;

// --- Audio Utilities ---

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// --- Component: Landing Page ---

const LandingPage = ({ onGoToAuth }: { onGoToAuth: () => void }) => {
  const homeRef = useRef<HTMLDivElement>(null);

  const scrollToHome = () => {
    homeRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={styles.landingWrapper}>
      {/* Header */}
      <header style={styles.landingHeader}>
        <div style={styles.logo}>Bothu Jobs</div>
        <nav style={styles.landingNav}>
          <button style={styles.landingNavLink} onClick={scrollToHome}>Home</button>
          <button style={styles.landingNavLink} onClick={onGoToAuth}>Login</button>
          <a style={styles.landingNavLink} href="mailto:bonifacethuo@proton.me">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section ref={homeRef} style={styles.heroSection}>
        <div style={styles.heroContent}>
          <div style={styles.heroText}>
            <h1 style={styles.heroHeadline}>Ace Your Interviews with AI-Powered Coaching!</h1>
            <p style={styles.heroSubtext}>Practice, optimize, and succeed in every interview with our personalized response assistant.</p>
            <button style={{ ...styles.button, ...styles.buttonPrimary, padding: '16px 32px', fontSize: '18px' }} onClick={onGoToAuth}>
              Get Started
            </button>
          </div>
          <div style={styles.heroImageContainer}>
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1000" 
              alt="Interviewing with AI" 
              style={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section style={styles.landingSection}>
        <h2 style={{ ...styles.title, textAlign: 'center', fontSize: '32px', marginBottom: '48px' }}>How Bothu Jobs Works</h2>
        <div style={styles.stepsGrid}>
          <div style={styles.stepCard}>
            <div style={{ ...styles.stepIcon, background: '#E0F2FE', color: '#0284C7' }}>1</div>
            <h3 style={styles.stepTitle}>Upload Your CV</h3>
            <p style={styles.stepDescription}>AI analyzes your resume and prepares you for tailored interview scenarios.</p>
          </div>
          <div style={styles.stepCard}>
            <div style={{ ...styles.stepIcon, background: '#F0FDF4', color: '#16A34A' }}>2</div>
            <h3 style={styles.stepTitle}>Practice Lab</h3>
            <p style={styles.stepDescription}>Simulated interview sessions with real-time feedback on your performance.</p>
          </div>
          <div style={styles.stepCard}>
            <div style={{ ...styles.stepIcon, background: '#FEF2F2', color: '#DC2626' }}>3</div>
            <h3 style={styles.stepTitle}>Live Assist</h3>
            <p style={styles.stepDescription}>Get instant AI suggestions during real interviews to keep you on track.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ ...styles.landingSection, background: '#FFFFFF' }}>
        <h2 style={{ ...styles.title, textAlign: 'center', fontSize: '32px', marginBottom: '48px' }}>What Our Users Say</h2>
        <div style={styles.testimonialGrid}>
          <div style={styles.testimonialCard}>
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" alt="Alex Johnson" style={styles.testimonialAvatar} />
            <h4 style={styles.testimonialName}>Alex Johnson</h4>
            <p style={styles.testimonialQuote}>“Bothu Jobs helped me gain confidence for my interviews. Highly recommend!”</p>
          </div>
          <div style={styles.testimonialCard}>
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" alt="Sarah Williams" style={styles.testimonialAvatar} />
            <h4 style={styles.testimonialName}>Sarah Williams</h4>
            <p style={styles.testimonialQuote}>“The Live Assist Copilot is a game-changer. I felt ready for my real interviews!”</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaHeadline}>Start your journey today!</h2>
        <button style={{ ...styles.button, backgroundColor: '#FFFFFF', color: '#2563EB', padding: '16px 40px', fontSize: '18px' }} onClick={onGoToAuth}>
          Get Started Now
        </button>
      </section>

      {/* Footer */}
      <footer style={styles.landingFooter}>
        <p style={{ margin: 0 }}>Contact: bonifacethuo@proton.me</p>
        <p style={{ marginTop: '8px', opacity: 0.7 }}>&copy; 2025 Bothu Jobs. All rights reserved.</p>
      </footer>
    </div>
  );
};

// --- Component: Login Page ---

const LoginPage = ({ onLogin }: { onLogin: (name: string, email: string) => void }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) onLogin(name, email);
  };

  return (
    <div style={styles.authWrapper}>
      <div style={styles.authCard}>
        <div style={styles.logo}>Bothu Jobs</div>
        <h2 style={{ ...styles.title, textAlign: 'center', marginBottom: '8px' }}>Login or Sign Up</h2>
        <p style={{ ...styles.subtitle, textAlign: 'center', marginBottom: '32px' }}>Welcome back! Enter your details to continue.</p>
        
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input 
              style={styles.input} 
              type="text" 
              placeholder="e.g. Alex Johnson" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              style={styles.input} 
              type="email" 
              placeholder="alex@example.com" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required
            />
          </div>
          <button type="submit" style={{ ...styles.button, ...styles.buttonPrimary, width: '100%', marginTop: '16px' }}>
            Continue
          </button>
        </form>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '24px' }}>
          <button style={styles.textButton}>Sign Up</button>
          <button style={styles.textButton}>Forgot Password</button>
        </div>
      </div>
    </div>
  );
};

// --- Component: Profile ---

const Profile = ({ user, onUpdateUser }: { user: UserProfile, onUpdateUser: (u: UserProfile) => void }) => {
  const [cvText, setCvText] = useState(user.primaryCv || '');
  const [showSavedPopup, setShowSavedPopup] = useState(false);

  const handleSave = () => {
    onUpdateUser({ ...user, primaryCv: cvText });
    setShowSavedPopup(true);
    setTimeout(() => setShowSavedPopup(false), 3000);
  };

  const handleClear = () => {
    if (confirm("Clear your Master CV?")) {
      setCvText('');
      onUpdateUser({ ...user, primaryCv: '' });
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Your Profile</h2>
      <p style={styles.subtitle}>Manage your personal information and master resume.</p>
      
      <div style={styles.profileInfoGrid}>
        <div>
          <label style={styles.label}>Full Name</label>
          <p style={styles.infoText}>{user.name}</p>
        </div>
        <div>
          <label style={styles.label}>Email Address</label>
          <p style={styles.infoText}>{user.email}</p>
        </div>
        <div>
          <label style={styles.label}>Member Since</label>
          <p style={styles.infoText}>{user.memberSince}</p>
        </div>
      </div>

      <div style={{ marginTop: '32px' }}>
        <h3 style={styles.title}>Primary Interview CV</h3>
        <p style={styles.subtitle}>Paste your master CV here. This will be the context used by Live Assist.</p>
        <textarea 
          style={{ ...styles.textarea, height: '300px' }} 
          placeholder="Paste your master CV content here..." 
          value={cvText} 
          onChange={e => setCvText(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button style={{ ...styles.button, ...styles.buttonPrimary }} onClick={handleSave}>
            Save CV
          </button>
          <button style={{ ...styles.button, ...styles.buttonPrimary }} onClick={handleSave}>
            Update CV
          </button>
          <button style={{ ...styles.button, backgroundColor: '#FEE2E2', color: '#B91C1C' }} onClick={handleClear}>
            Clear CV
          </button>
        </div>
      </div>

      {showSavedPopup && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.card, maxWidth: '400px', textAlign: 'center', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'}}>
            <h2 style={{...styles.title, color: '#059669', marginBottom: '16px'}}>✅ Your CV has been successfully saved!</h2>
            <button style={{...styles.button, ...styles.buttonPrimary, width: '100%'}} onClick={() => setShowSavedPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Component: Practice Lab ---

const PracticeLab = () => {
  const [step, setStep] = useState<'setup' | 'sim' | 'results'>('setup');
  const [role, setRole] = useState('');
  const [level, setLevel] = useState('Mid');
  const [type, setType] = useState('Mixed');
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<PracticeFeedback | null>(null);

  const startPractice = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate 5 interview questions for a ${level} ${role} role, focusing on ${type} topics. Return as a JSON array of strings.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      });
      setQuestions(JSON.parse(response.text!));
      setStep('sim');
    } catch (err) {
      alert("Failed to start session.");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Question: ${questions[currentQIndex]}\nAnswer: ${currentAnswer}`,
        config: {
          systemInstruction: "You are an interview coach. Evaluate the answer and provide feedback in JSON. scores are 0-100.",
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              clarity: { type: Type.NUMBER },
              confidence: { type: Type.NUMBER },
              relevance: { type: Type.NUMBER },
              betterAnswer: { type: Type.STRING },
              missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              tips: { type: Type.STRING }
            },
            required: ["clarity", "confidence", "relevance", "betterAnswer", "missingKeywords", "tips"]
          }
        }
      });
      setFeedback(JSON.parse(response.text!));
    } catch (err) {
      alert("Failed to analyze answer.");
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setCurrentAnswer('');
      setFeedback(null);
    } else {
      setStep('setup');
      setCurrentQIndex(0);
      setQuestions([]);
    }
  };

  if (step === 'setup') return (
    <div style={styles.card}>
      <h2 style={styles.title}>Practice Lab</h2>
      <p style={styles.subtitle}>Build confidence with unlimited mock interview simulations.</p>
      <div style={styles.inputGroup}>
        <label style={styles.label}>Job Role</label>
        <input style={styles.input} placeholder="e.g. Senior Product Manager" value={role} onChange={e => setRole(e.target.value)} />
      </div>
      <div style={{display: 'flex', gap: '16px', marginBottom: '24px'}}>
        <div style={{flex: 1}}>
          <label style={styles.label}>Experience Level</label>
          <select style={styles.input} value={level} onChange={e => setLevel(e.target.value)}>
            <option>Junior</option>
            <option>Mid</option>
            <option>Senior</option>
          </select>
        </div>
        <div style={{flex: 1}}>
          <label style={styles.label}>Interview Type</label>
          <select style={styles.input} value={type} onChange={e => setType(e.target.value)}>
            <option>Behavioral</option>
            <option>Technical</option>
            <option>Mixed</option>
          </select>
        </div>
      </div>
      <button style={{...styles.button, ...styles.buttonPrimary, width: '100%'}} onClick={startPractice} disabled={!role || loading}>
        {loading ? 'Generating Session...' : 'Start Practice'}
      </button>
    </div>
  );

  return (
    <div style={styles.card}>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
        <span style={{fontWeight: '700', color: '#2563EB'}}>Question {currentQIndex + 1} of 5</span>
        <button style={styles.textButton} onClick={() => setStep('setup')}>End Session</button>
      </div>
      <h2 style={{...styles.title, fontSize: '24px', marginBottom: '32px'}}>{questions[currentQIndex]}</h2>
      
      {!feedback ? (
        <>
          <textarea style={styles.textarea} placeholder="Type or speak your response..." value={currentAnswer} onChange={e => setCurrentAnswer(e.target.value)} />
          <p style={{fontSize: '12px', color: '#6B7280', marginTop: '8px'}}>🎙 Tip: Use the STAR method for behavioral questions.</p>
          <button style={{...styles.button, ...styles.buttonPrimary, width: '100%', marginTop: '24px'}} onClick={submitAnswer} disabled={!currentAnswer || loading}>
            {loading ? 'Analyzing...' : 'Submit Answer'}
          </button>
        </>
      ) : (
        <div style={styles.feedbackContainer}>
          <div style={styles.statsRow}>
            <div style={styles.miniStat}><span>Clarity</span><strong>{feedback.clarity}%</strong></div>
            <div style={styles.miniStat}><span>Confidence</span><strong>{feedback.confidence}%</strong></div>
            <div style={styles.miniStat}><span>Relevance</span><strong>{feedback.relevance}%</strong></div>
          </div>
          <div style={styles.feedbackSection}>
            <h4 style={styles.feedbackLabel}>Suggested Better Answer</h4>
            <p style={styles.feedbackContent}>{feedback.betterAnswer}</p>
          </div>
          <div style={styles.feedbackSection}>
            <h4 style={styles.feedbackLabel}>Missing Keywords</h4>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>
              {feedback.missingKeywords.map(kw => <span key={kw} style={styles.keywordBadge}>{kw}</span>)}
            </div>
          </div>
          <div style={styles.feedbackSection}>
            <h4 style={styles.feedbackLabel}>Speaking Tips</h4>
            <p style={styles.feedbackContent}>{feedback.tips}</p>
          </div>
          <button style={{...styles.button, ...styles.buttonPrimary, width: '100%', marginTop: '24px'}} onClick={nextQuestion}>
            {currentQIndex < 4 ? 'Next Question' : 'Finish Session'}
          </button>
        </div>
      )}
    </div>
  );
};

// --- Component: Live Assist ---

const LiveAssist = ({ user, onUpdateCredits, onUsedTrial, forceTrialStart }: { user: UserProfile, onUpdateCredits: (c: number) => void, onUsedTrial: () => void, forceTrialStart?: boolean }) => {
  const [isActive, setIsActive] = useState(false);
  const [isTrial, setIsTrial] = useState(false);
  const [trialSecondsRemaining, setTrialSecondsRemaining] = useState(7 * 60);
  const [showUpsellModal, setShowUpsellModal] = useState(false);

  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [suggestion, setSuggestion] = useState<LiveSuggestion | null>(null);
  const [status, setStatus] = useState('Idle');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [wordPref, setWordPref] = useState<WordPreference>('medium');
  const [customWords, setCustomWords] = useState(60);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const trialIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (forceTrialStart && !user.hasUsedTrial && !isActive) {
      startTrial();
    }
  }, [forceTrialStart]);

  useEffect(() => {
    if (isActive && isTrial) {
      trialIntervalRef.current = window.setInterval(() => {
        setTrialSecondsRemaining(prev => {
          if (prev <= 1) {
            handleTrialEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (trialIntervalRef.current) clearInterval(trialIntervalRef.current);
    }
    return () => { if (trialIntervalRef.current) clearInterval(trialIntervalRef.current); };
  }, [isActive, isTrial]);

  const handleTrialEnd = () => {
    setIsActive(false);
    setIsListening(false);
    setIsProcessing(false);
    setSuggestion(null);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    onUsedTrial();
    setShowUpsellModal(true);
  };

  const getTargetWordCount = () => {
    if (wordPref === 'short') return 35;
    if (wordPref === 'medium') return 60;
    if (wordPref === 'detailed') return 100;
    return customWords;
  };

  const startTrial = () => {
    if (!user.primaryCv) return alert("Please add your CV in Profile to enable smart interview suggestions.");
    setIsTrial(true);
    setTrialSecondsRemaining(7 * 60);
    setIsActive(true);
    setStatus('Idle');
    setErrorMsg('');
  };

  const toggleSession = () => {
    if (!isActive) {
      if (!user.primaryCv) return alert("Please add your CV in Profile to enable smart interview suggestions.");
      if (user.credits < 2) return alert("You need at least 2 credits to start a live session.");
      onUpdateCredits(user.credits - 2);
      setIsTrial(false);
      setIsActive(true);
      setStatus('Idle');
      setErrorMsg('');
    } else {
      setIsActive(false);
      setIsListening(false);
      setIsProcessing(false);
      setSuggestion(null);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    }
  };

  const startListening = async () => {
    setErrorMsg('');
    setSuggestion(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        processAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsListening(true);
      setStatus('Listening to interviewer...');
    } catch (err) {
      setErrorMsg('Microphone access is required for Live Assist.');
    }
  };

  const stopListening = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsListening(false);
      setIsProcessing(true);
      setStatus('Processing...');
    }
  };

  const processAudio = async (blob: Blob) => {
    const targetWords = getTargetWordCount();
    try {
      const base64Audio = await blobToBase64(blob);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { inlineData: { mimeType: 'audio/webm', data: base64Audio } },
              { text: `CONTEXT: User CV: ${user.primaryCv}\n\nTASK: Listen to the audio. If it's an interview question, return a spoken-style answer based on the CV. Strictly under ${targetWords} words. If not a question, return { "isQuestion": false }. RESPONSE FORMAT: JSON object with isQuestion (bool), primaryAnswer (spoken text), starAnswer (only if behavioral, STAR format). No markdown, keep it direct synthesis.` }
            ]
          }
        ],
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isQuestion: { type: Type.BOOLEAN },
              primaryAnswer: { type: Type.STRING },
              starAnswer: { type: Type.STRING }
            },
            required: ['isQuestion', 'primaryAnswer']
          }
        }
      });

      const result = JSON.parse(response.text!) as LiveSuggestion;
      if (result.isQuestion) {
        setSuggestion(result);
        setStatus('Answer Ready');
      } else {
        setErrorMsg('No clear question detected. Try again.');
        setStatus('Idle');
      }
    } catch (err) {
      setErrorMsg("Couldn't understand the question. Please repeat.");
      setStatus('Idle');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    if (suggestion) {
      navigator.clipboard.writeText(suggestion.primaryAnswer);
      alert("Answer copied!");
    }
  };

  const modifySuggestionLength = async (type: 'shorter' | 'longer') => {
    if (!suggestion) return;
    setIsProcessing(true);
    setStatus('Adjusting...');
    try {
      const currentWords = suggestion.primaryAnswer.split(' ').length;
      const targetWords = type === 'shorter' ? Math.max(15, Math.floor(currentWords * 0.75)) : Math.floor(currentWords * 1.25);
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Original Answer: ${suggestion.primaryAnswer}\n\nRewrite this to be ${type} (around ${targetWords} words). Maintain natural speaking tone and relevance to CV. Return JSON with same schema.`,
        config: { responseMimeType: 'application/json' }
      });
      setSuggestion(JSON.parse(response.text!));
      setStatus('Answer Ready');
    } catch (err) {
      setErrorMsg("Failed to adjust length.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.card}>
      <div style={styles.liveHeader}>
        <div>
          <h2 style={styles.title}>Live Assist (Copilot)</h2>
          <p style={styles.subtitle}>Real-time spoken answers based on your experience.</p>
        </div>
        {isActive && (
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <div style={styles.pulsingDot}></div>
            <span style={{fontWeight: '700', color: '#EF4444', fontSize: '12px'}}>
              {isTrial ? `FREE TRIAL ACTIVE (${formatTime(trialSecondsRemaining)})` : 'LIVE ASSIST ACTIVE'}
            </span>
          </div>
        )}
      </div>

      {!isActive ? (
        <div style={{display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center', padding: '20px 0'}}>
          {!user.hasUsedTrial && (
            <div style={{...styles.packCard, borderColor: '#10B981', background: '#F0FDF4', maxWidth: '400px', width: '100%'}}>
              <div style={{ fontSize: '10px', fontWeight: '800', color: '#059669', textTransform: 'uppercase', marginBottom: '8px' }}>Perfect to test</div>
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Trial Session — 7 Minutes Free</h3>
              <p style={{ fontSize: '13px', color: '#065F46', margin: '12px 0' }}>Context: Master CV loaded</p>
              <button style={{ ...styles.button, backgroundColor: '#10B981', color: 'white', width: '100%', cursor: 'pointer' }} onClick={startTrial}>
                Start Free 7-Minute Trial
              </button>
            </div>
          )}

          <div style={{width: '100%', maxWidth: '500px'}}>
            <label style={styles.label}>Interview Setup</label>
            <p style={{fontSize: '13px', color: '#6B7280', marginBottom: '16px'}}>
              {user.primaryCv ? '✅ Context: Master CV loaded' : '❌ Context: No CV found in Profile'}
            </p>

            <label style={styles.label}>Response Length Preference</label>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '16px'}}>
              {(['short', 'medium', 'detailed', 'custom'] as WordPreference[]).map(p => (
                <button 
                  key={p} 
                  onClick={() => setWordPref(p)}
                  style={{
                    ...styles.miniActionBtn, 
                    backgroundColor: wordPref === p ? '#2563EB' : 'white',
                    color: wordPref === p ? 'white' : '#4B5563',
                    padding: '10px 0',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
            {wordPref === 'custom' && (
              <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px'}}>
                <input 
                  type="range" min="10" max="150" step="5" 
                  value={customWords} 
                  onChange={e => setCustomWords(parseInt(e.target.value))}
                  style={{flex: 1, cursor: 'pointer'}}
                />
                <span style={{fontSize: '14px', fontWeight: '700', width: '70px'}}>{customWords} words</span>
              </div>
            )}
          </div>
          <button style={{...styles.button, ...styles.buttonPrimary, padding: '16px 40px', fontSize: '16px', cursor: 'pointer'}} onClick={toggleSession}>
            Start Copilot Session (2 Credits)
          </button>
        </div>
      ) : (
        <div style={styles.copilotGrid}>
          <div style={styles.micControlSection}>
            <div 
              style={{
                ...styles.bigMicButton, 
                backgroundColor: isListening ? '#EF4444' : isProcessing ? '#9CA3AF' : suggestion ? '#22C55E' : '#E5E7EB',
                animation: isListening ? 'pulse 1.5s infinite' : 'none'
              }}
              onClick={isListening ? stopListening : isProcessing ? undefined : startListening}
            >
              {isProcessing ? (
                <div style={styles.spinnerWhite}></div>
              ) : (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={isListening || suggestion ? "white" : "#4B5563"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  <line x1="12" x2="12" y1="19" y2="22"></line>
                </svg>
              )}
            </div>
            <p style={{marginTop: '16px', fontWeight: '800', color: isListening ? '#EF4444' : '#1F2937'}}>{status}</p>
            {errorMsg && <p style={{color: '#EF4444', fontSize: '13px', marginTop: '8px', textAlign: 'center'}}>{errorMsg}</p>}
            
            <div style={{marginTop: 'auto', textAlign: 'center'}}>
               {isTrial && <p style={{fontSize: '14px', fontWeight: '700', color: '#059669', marginBottom: '12px'}}>Trial Ending in: {formatTime(trialSecondsRemaining)}</p>}
               <p style={{fontSize: '11px', color: '#9CA3AF', marginBottom: '10px'}}>Target: {getTargetWordCount()} words</p>
               <button style={{...styles.textButton, color: '#6B7280', cursor: 'pointer'}} onClick={toggleSession}>Close Session</button>
            </div>
          </div>

          <div style={styles.suggestionPanel}>
            {suggestion ? (
              <div style={styles.suggestionContentInner}>
                <div style={{borderBottom: '1px solid #F1F5F9', paddingBottom: '16px'}}>
                  <h4 style={styles.suggestTitle}>Suggested Answer</h4>
                  <p style={{...styles.suggestText, fontSize: '17px', fontWeight: '500'}}>{suggestion.primaryAnswer}</p>
                </div>

                {suggestion.starAnswer && (
                  <div>
                    <h4 style={styles.suggestTitle}>STAR Method Alternative</h4>
                    <p style={{...styles.suggestText, fontSize: '14px', color: '#64748B'}}>{suggestion.starAnswer}</p>
                  </div>
                )}

                <div style={{...styles.actionRow, marginTop: 'auto', borderTop: '1px solid #F1F5F9', paddingTop: '16px'}}>
                  <button style={{...styles.miniActionBtn, flex: 1, cursor: 'pointer'}} onClick={handleCopy}>Copy Answer</button>
                  <button style={{...styles.miniActionBtn, flex: 1, cursor: 'pointer'}} onClick={() => modifySuggestionLength('shorter')}>Shorter</button>
                  <button style={{...styles.miniActionBtn, flex: 1, cursor: 'pointer'}} onClick={() => modifySuggestionLength('longer')}>Slightly Longer</button>
                </div>
              </div>
            ) : (
              <div style={styles.emptySuggestion}>
                <p style={{fontSize: '15px', color: '#64748B'}}>Tap microphone to capture a question.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {showUpsellModal && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.card, maxWidth: '450px', position: 'relative'}}>
            <h2 style={styles.title}>Trial Ended!</h2>
            <p style={{margin: '16px 0', color: '#4B5563', lineHeight: '1.5'}}>
              Enjoyed your trial? Get full access to continuous Live Assist, ATS optimization, and more by buying credits.
            </p>
            <div style={{display: 'flex', gap: '12px'}}>
              <button style={{...styles.button, backgroundColor: '#E5E7EB', flex: 1, cursor: 'pointer'}} onClick={() => setShowUpsellModal(false)}>Close</button>
              <button style={{...styles.button, ...styles.buttonPrimary, flex: 1, cursor: 'pointer'}} onClick={() => { setShowUpsellModal(false); window.location.hash = '#credits'; }}>Buy Credits</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Component: Credits ---

interface CreditPlan {
  name: string;
  amt: number;
  price: string;
  usdAmount: number;
  badge: string;
  label: string;
  type: string;
  paystackLink: string;
}

const Credits = ({ user, onBuy, onStartTrial }: { user: UserProfile, onBuy: (plan: CreditPlan) => void, onStartTrial: () => void }) => {
  const packs: CreditPlan[] = [
    { name: 'Starter', amt: 5, price: '$5', usdAmount: 5, badge: 'Perfect to test', label: 'Let me try this', type: 'neutral', paystackLink: 'https://paystack.shop/pay/starterbothu' },
    { name: 'Most Popular', amt: 18, price: '$15', usdAmount: 15, badge: 'MOST POPULAR', label: 'Best balance price/practice', type: 'highlight', paystackLink: 'https://paystack.shop/pay/mostpopular' },
    { name: 'Forever', amt: 40, price: '$25', usdAmount: 25, badge: 'BEST VALUE', label: 'Serious interview prep', type: 'accent', paystackLink: 'https://paystack.shop/pay/forevercredits' },
  ];

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Manage Credits</h2>
      <div style={styles.creditsDisplay}>
        <div style={styles.creditsDisplayLabel}>Current Balance</div>
        <div style={styles.creditsDisplayValue}>{user.credits} Credits Remaining</div>
      </div>
      
      <div style={styles.packGrid}>
        {!user.hasUsedTrial && (
          <div style={{ ...styles.packCard, borderColor: '#10B981', borderStyle: 'dashed', borderWidth: '2px' }}>
            <div style={{ fontSize: '10px', fontWeight: '800', color: '#059669', textTransform: 'uppercase', marginBottom: '8px' }}>Perfect to test</div>
            <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Trial Session</h3>
            <p style={{ fontSize: '32px', fontWeight: '900', margin: '16px 0' }}>FREE</p>
            <p style={{ fontSize: '13px', color: '#065F46', marginBottom: '24px' }}>"7 Minutes Free Trial"</p>
            <button style={{ ...styles.button, backgroundColor: '#10B981', color: 'white', width: '100%', cursor: 'pointer' }} onClick={onStartTrial}>Start Free Trial</button>
          </div>
        )}
        
        {packs.map(p => {
          let cardStyle = { ...styles.packCard };
          if (p.type === 'highlight') cardStyle = { ...cardStyle, ...styles.packCardHighlight };
          if (p.type === 'accent') cardStyle = { ...cardStyle, ...styles.packCardAccent };

          return (
            <div key={p.name} style={cardStyle}>
              <div style={{ fontSize: '10px', fontWeight: '800', color: p.type === 'neutral' ? '#6B7280' : '#2563EB', textTransform: 'uppercase', marginBottom: '8px' }}>{p.badge}</div>
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>{p.name}</h3>
              <p style={{ fontSize: '32px', fontWeight: '900', margin: '16px 0' }}>{p.price}</p>
              <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '24px' }}>"{p.label}"</p>
              <button 
                style={{ ...styles.button, ...(p.type === 'highlight' ? styles.buttonPrimary : { backgroundColor: '#F3F4F6' }), width: '100%', cursor: 'pointer' }} 
                onClick={() => onBuy(p)}
              >
                Purchase Credits
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- Component: ATS Converter ---

const ATSConverter = ({ onSaveCv }: { onSaveCv: (cv: SavedCv) => void }) => {
  const [cvText, setCvText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AtsCvResult | null>(null);

  const handleOptimize = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `USER CV:\n${cvText}\n\nTARGET JD:\n${jobDescription}`,
        config: {
          systemInstruction: "Optimize the CV for ATS. Return JSON.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              full_text: { type: Type.STRING },
              summary_only: { type: Type.STRING },
              ats_match_score: { type: Type.NUMBER }
            }
          }
        }
      });
      const data = JSON.parse(response.text!) as AtsCvResult;
      setResult(data);
      onSaveCv({
        id: Date.now().toString(),
        name: `Optimized CV ${new Date().toLocaleDateString()}`,
        content: data.full_text,
        date: new Date().toISOString()
      });
    } catch (err) { alert("Optimization failed."); }
    finally { setLoading(false); }
  };

  if (loading) return (
    <div style={styles.card}>
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <h3 style={styles.loadingTitle}>Optimizing...</h3>
      </div>
    </div>
  );

  if (result) return (
    <div style={styles.card}>
      <h2 style={styles.title}>Match Score: {result.ats_match_score}%</h2>
      <pre style={styles.previewArea}>{result.full_text}</pre>
      <div style={{display: 'flex', gap: '12px', marginTop: '20px'}}>
        <button style={{...styles.button, ...styles.buttonPrimary, cursor: 'pointer'}} onClick={() => navigator.clipboard.writeText(result.full_text)}>Copy Full CV</button>
        <button style={{...styles.textButton, cursor: 'pointer'}} onClick={() => setResult(null)}>Back</button>
      </div>
    </div>
  );

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>ATS CV Converter</h2>
      <textarea style={styles.textarea} placeholder="Paste Current CV..." value={cvText} onChange={e => setCvText(e.target.value)} />
      <textarea style={{...styles.textarea, height: '120px', marginTop: '16px'}} placeholder="Paste Job Description..." value={jobDescription} onChange={e => setJobDescription(e.target.value)} />
      <button style={{...styles.button, ...styles.buttonPrimary, width: '100%', marginTop: '16px', cursor: 'pointer'}} onClick={handleOptimize}>Optimize for ATS</button>
    </div>
  );
};

// --- Main App ---

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [forceTrial, setForceTrial] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState<{ text: string, type: 'success' | 'error' | 'loading' } | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('bothu_user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setUser(u);
      setIsAuthenticated(true);
    }
    
    // Check for Paystack redirect parameters on mount
    const urlParams = new URLSearchParams(window.location.search);
    const reference = urlParams.get('reference') || urlParams.get('trxref');
    
    if (reference) {
      verifyPayment(reference);
      // Clean up URL to prevent multiple verify attempts on refresh
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const verifyPayment = async (reference: string) => {
    setPaymentMessage({ text: 'Verifying payment status...', type: 'loading' });
    
    try {
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference })
      });

      if (response.ok) {
        // Credits are determined by the backend based on the payment link used
        const data = await response.json();
        const grantedCredits = data.credits || 0;
        
        const storedUser = localStorage.getItem('bothu_user');
        if (storedUser && user) {
          const updatedUser = { ...user, credits: user.credits + grantedCredits };
          handleUpdateUser(updatedUser);
        }
        setPaymentMessage({ text: 'Payment successful — your credits are now available ❤️', type: 'success' });
      } else {
        setPaymentMessage({ text: 'We couldn’t verify your payment. Please contact support.', type: 'error' });
      }
    } catch (err) {
      // Graceful fallback showing failure if verification request itself fails
      setPaymentMessage({ text: 'We couldn’t verify your payment. Please contact support.', type: 'error' });
    }
  };

  const handleLogin = (name: string, email: string) => {
    const newUser: UserProfile = {
      name,
      email,
      role: 'User',
      industry: 'Unspecified',
      credits: 0, 
      primaryCv: '',
      hasUsedTrial: false,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('bothu_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowAuth(false);
    setUser(null);
    localStorage.removeItem('bothu_user');
  };

  const handleUpdateUser = (updated: UserProfile) => {
    setUser(updated);
    localStorage.setItem('bothu_user', JSON.stringify(updated));
  };

  const handleStartTrialFromCredits = () => {
    setActiveTab('live');
    setForceTrial(true);
    setTimeout(() => setForceTrial(false), 500);
  };

  // Paystack Redirect Implementation
  const handlePurchase = (plan: CreditPlan) => {
    if (!user) return;
    setPaymentMessage(null);
    
    // Redirect to the Paystack payment link
    window.location.href = plan.paystackLink;
  };

  if (!isAuthenticated) {
    if (showAuth) {
      return <LoginPage onLogin={handleLogin} />;
    }
    return <LandingPage onGoToAuth={() => setShowAuth(true)} />;
  }

  if (!user) return null;

  return (
    <div style={styles.appContainer}>
      <nav style={styles.sidebar}>
        <div style={styles.logo}>Bothu Jobs</div>
        <div style={styles.navGroup}>
          <button style={activeTab === 'dashboard' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
          <button style={activeTab === 'profile' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('profile')}>Profile</button>
          <button style={activeTab === 'cv-converter' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('cv-converter')}>ATS CV Converter</button>
          <button style={activeTab === 'practice' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('practice')}>Practice Lab</button>
          <button style={activeTab === 'live' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('live')}>Live Assist</button>
          <button id="credits-nav" style={activeTab === 'credits' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('credits')}>Credits</button>
        </div>
        <div style={styles.creditsBox}>
          <div style={styles.creditsLabel}>Balance</div>
          <div style={styles.creditsValue}>{user.credits}</div>
        </div>
        <button style={{ ...styles.textButton, marginTop: '20px', color: '#9CA3AF', cursor: 'pointer' }} onClick={handleLogout}>Logout</button>
      </nav>

      <main style={styles.mainContent}>
        <header style={styles.header}>
          <h1 style={styles.headerTitle}>{activeTab.replace('-', ' ').toUpperCase()}</h1>
          <div style={styles.userProfile}>
            <span style={{marginRight: '12px', color: '#6B7280', fontSize: '14px'}}>{user.credits} Credits Remaining</span>
            <div style={styles.userAvatar}>{user.name.charAt(0)}</div>
          </div>
        </header>

        {paymentMessage && (
          <div style={{
            ...styles.alertBanner,
            backgroundColor: paymentMessage.type === 'success' ? '#D1FAE5' : paymentMessage.type === 'loading' ? '#DBEAFE' : '#FEE2E2',
            color: paymentMessage.type === 'success' ? '#065F46' : paymentMessage.type === 'loading' ? '#1E40AF' : '#991B1B',
            borderColor: paymentMessage.type === 'success' ? '#10B981' : paymentMessage.type === 'loading' ? '#3B82F6' : '#F87171'
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              {paymentMessage.type === 'loading' && <div style={{...styles.spinner, width: '16px', height: '16px', borderTopColor: '#1E40AF'}}></div>}
              <span>{paymentMessage.text}</span>
            </div>
            {paymentMessage.type !== 'loading' && <button style={styles.closeAlert} onClick={() => setPaymentMessage(null)}>✕</button>}
          </div>
        )}

        <section style={styles.section}>
          {activeTab === 'dashboard' && (
            <div style={styles.card}>
              <h2 style={styles.title}>Welcome back, {user.name}!</h2>
              <div style={styles.dashboardStats}>
                <div style={styles.statBox}><h3>{user.credits}</h3><p>Credits Remaining</p></div>
                <div style={styles.statBox}><h3>{user.primaryCv ? 'Ready' : 'Incomplete'}</h3><p>Master CV Status</p></div>
              </div>
              <button 
                style={{ ...styles.button, ...styles.buttonPrimary, marginTop: '24px', cursor: 'pointer' }}
                onClick={() => setActiveTab('profile')}
              >
                Go to Profile
              </button>
            </div>
          )}
          {activeTab === 'profile' && <Profile user={user} onUpdateUser={handleUpdateUser} />}
          {activeTab === 'cv-converter' && <ATSConverter onSaveCv={() => {}} />}
          {activeTab === 'practice' && <PracticeLab />}
          {activeTab === 'live' && (
            <LiveAssist 
              user={user} 
              onUpdateCredits={c => handleUpdateUser({ ...user, credits: c })} 
              onUsedTrial={() => handleUpdateUser({ ...user, hasUsedTrial: true })}
              forceTrialStart={forceTrial}
            />
          )}
          {activeTab === 'credits' && <Credits user={user} onBuy={handlePurchase} onStartTrial={handleStartTrialFromCredits} />}
        </section>
      </main>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes pulse { 0% { transform: scale(0.98); opacity: 0.6; } 50% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.98); opacity: 0.6; } }
      `}</style>
    </div>
  );
};

// --- Styles ---

const styles: Record<string, React.CSSProperties> = {
  // Landing Page Styles
  landingWrapper: { background: '#F9FAFB', color: '#111827', width: '100vw', overflowX: 'hidden' },
  landingHeader: { height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 80px', background: '#FFFFFF', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  landingNav: { display: 'flex', gap: '32px' },
  landingNavLink: { textDecoration: 'none', color: '#4B5563', fontWeight: '600', fontSize: '16px', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' },
  heroSection: { padding: '80px 80px', background: 'linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)', minHeight: '80vh', display: 'flex', alignItems: 'center' },
  heroContent: { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '64px', flexWrap: 'wrap' },
  heroText: { flex: 1, minWidth: '320px' },
  heroHeadline: { fontSize: '56px', fontWeight: '800', lineHeight: '1.1', color: '#111827', marginBottom: '24px' },
  heroSubtext: { fontSize: '20px', color: '#4B5563', marginBottom: '40px', lineHeight: '1.6' },
  heroImageContainer: { flex: 1, minWidth: '320px', display: 'flex', justifyContent: 'center' },
  heroImage: { width: '100%', maxWidth: '600px', borderRadius: '32px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: '8px solid white' },
  landingSection: { padding: '100px 80px', maxWidth: '1200px', margin: '0 auto' },
  stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' },
  stepCard: { padding: '40px', background: 'white', borderRadius: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', textAlign: 'center', transition: 'transform 0.3s ease' },
  stepIcon: { width: '64px', height: '64px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '24px', fontWeight: '800' },
  stepTitle: { fontSize: '20px', fontWeight: '700', marginBottom: '16px' },
  stepDescription: { fontSize: '16px', color: '#6B7280', lineHeight: '1.5' },
  testimonialGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' },
  testimonialCard: { padding: '40px', borderRadius: '24px', background: '#F9FAFB', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'box-shadow 0.3s' },
  testimonialAvatar: { width: '80px', height: '80px', borderRadius: '50%', marginBottom: '24px', border: '4px solid white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  testimonialName: { fontSize: '18px', fontWeight: '700', marginBottom: '8px' },
  testimonialQuote: { fontSize: '16px', color: '#4B5563', fontStyle: 'italic', lineHeight: '1.6' },
  ctaSection: { padding: '100px 80px', background: '#2563EB', textAlign: 'center', color: 'white' },
  ctaHeadline: { fontSize: '40px', fontWeight: '800', marginBottom: '40px' },
  landingFooter: { padding: '60px 80px', background: '#111827', color: 'white', textAlign: 'center' },

  // Internal App Styles
  alertBanner: { padding: '16px 24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '600' },
  closeAlert: { background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'inherit', fontWeight: 'bold' },
  authWrapper: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  authCard: { backgroundColor: '#FFFFFF', padding: '48px', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '440px' },
  profileInfoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', backgroundColor: '#F9FAFB', padding: '24px', borderRadius: '12px' },
  infoText: { fontSize: '16px', fontWeight: '700', color: '#111827', marginTop: '4px' },
  appContainer: { display: 'flex', minHeight: '100vh', backgroundColor: '#F9FAFB' },
  sidebar: { width: '260px', backgroundColor: '#FFFFFF', borderRight: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', padding: '24px', position: 'fixed', left: 0, top: 0, bottom: 0 },
  logo: { fontSize: '24px', fontWeight: '800', color: '#2563EB', marginBottom: '40px' },
  navGroup: { display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 },
  navItem: { padding: '12px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'transparent', textAlign: 'left', fontSize: '14px', fontWeight: '500', color: '#4B5563', cursor: 'pointer' },
  navItemActive: { padding: '12px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#EFF6FF', textAlign: 'left', fontSize: '14px', fontWeight: '600', color: '#2563EB', cursor: 'pointer' },
  creditsBox: { marginTop: 'auto', backgroundColor: '#F3F4F6', padding: '16px', borderRadius: '12px', textAlign: 'center' },
  creditsLabel: { fontSize: '12px', color: '#6B7280', textTransform: 'uppercase' },
  creditsValue: { fontSize: '24px', fontWeight: '700' },
  mainContent: { marginLeft: '260px', flex: 1, padding: '32px', maxWidth: '1100px' },
  header: { display: 'flex', alignItems: 'center', marginBottom: '32px' },
  headerTitle: { fontSize: '20px', fontWeight: '700', flex: 1, color: '#111827' },
  userProfile: { display: 'flex', alignItems: 'center' },
  userAvatar: { width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#2563EB', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  section: { width: '100%' },
  card: { backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB' },
  title: { fontSize: '20px', fontWeight: '700', marginBottom: '8px' },
  subtitle: { fontSize: '14px', color: '#6B7280', marginBottom: '24px' },
  input: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #D1D5DB', marginBottom: '16px' },
  textarea: { width: '100%', height: '140px', padding: '12px', borderRadius: '8px', border: '1px solid #D1D5DB', resize: 'vertical', fontFamily: 'inherit' },
  button: { padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' },
  buttonPrimary: { backgroundColor: '#2563EB', color: '#FFFFFF' },
  textButton: { background: 'none', border: 'none', color: '#2563EB', fontWeight: '600', cursor: 'pointer' },
  loadingContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px' },
  spinner: { width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #2563EB', borderRadius: '50%', animation: 'spin 1s linear infinite' },
  spinnerWhite: { width: '28px', height: '28px', border: '3px solid rgba(255,255,255,0.3)', borderTop: '3px solid #FFF', borderRadius: '50%', animation: 'spin 1s linear infinite' },
  previewArea: { backgroundColor: '#F9FAFB', padding: '20px', borderRadius: '8px', border: '1px solid #E5E7EB', whiteSpace: 'pre-wrap', maxHeight: '400px', overflowY: 'auto' },
  feedbackContainer: { marginTop: '20px' },
  statsRow: { display: 'flex', gap: '16px', marginBottom: '24px' },
  miniStat: { flex: 1, backgroundColor: '#F3F4F6', padding: '12px', borderRadius: '8px', textAlign: 'center' },
  feedbackSection: { marginBottom: '16px' },
  feedbackLabel: { fontSize: '14px', fontWeight: '700', marginBottom: '4px' },
  feedbackContent: { fontSize: '14px', color: '#374151' },
  keywordBadge: { backgroundColor: '#E0F2FE', color: '#0369A1', padding: '4px 10px', borderRadius: '99px', fontSize: '12px', fontWeight: '600' },
  pulsingDot: { width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%', animation: 'pulse 1.5s infinite' },
  liveHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #F3F4F6', paddingBottom: '16px' },
  copilotGrid: { display: 'grid', gridTemplateColumns: '240px 1fr', gap: '32px', minHeight: '400px' },
  micControlSection: { borderRight: '1px solid #F3F4F6', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0' },
  bigMicButton: { width: '100px', height: '100px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  suggestionPanel: { backgroundColor: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column' },
  suggestionContentInner: { display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 },
  suggestTitle: { fontSize: '11px', fontWeight: '800', color: '#64748B', textTransform: 'uppercase', marginBottom: '8px' },
  suggestText: { fontSize: '15px', color: '#1E293B', lineHeight: '1.6', margin: 0 },
  actionRow: { display: 'flex', gap: '8px', marginTop: '12px' },
  miniActionBtn: { backgroundColor: '#FFF', border: '1px solid #E2E8F0', borderRadius: '6px', padding: '6px 12px', fontSize: '12px', fontWeight: '600', color: '#4B5563', cursor: 'pointer' },
  emptySuggestion: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#9CA3AF' },
  packGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '24px' },
  packCard: { padding: '24px', borderRadius: '16px', textAlign: 'center', border: '1px solid #E5E7EB', backgroundColor: '#FFF', display: 'flex', flexDirection: 'column' },
  packCardHighlight: { transform: 'scale(1.05)', borderColor: '#2563EB', zIndex: 2, boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.2)' },
  packCardAccent: { borderColor: '#2563EB' },
  creditsDisplay: { backgroundColor: '#2563EB', color: 'white', padding: '32px', borderRadius: '16px', textAlign: 'center', marginBottom: '32px' },
  creditsDisplayLabel: { fontSize: '14px', opacity: 0.8 },
  creditsDisplayValue: { fontSize: '36px', fontWeight: '800' },
  dashboardStats: { display: 'flex', gap: '16px', marginTop: '24px' },
  statBox: { flex: 1, padding: '20px', backgroundColor: '#F3F4F6', borderRadius: '12px' },
  label: { display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' },
  inputGroup: { marginBottom: '20px' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
};

const root = createRoot(document.getElementById('app')!);
root.render(<App />);
