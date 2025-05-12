import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [idea, setIdea] = useState('A subscription-based AI service that automatically creates, launches, and optimizes micro online businesses (e.g., niche dropshipping stores or digital product sites) tailored to trending markets using user preferences.');
  const [loading, setLoading] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [keywords, setKeywords] = useState('');
  const [buttonPosition, setButtonPosition] = useState('center');
  const [selectedStep, setSelectedStep] = useState(0);

  // Unique emojis for up to 8 steps
  const roadmapEmojis = ['🎯', '⚡', '🛠️', '🚀', '🔒', '🔧', '📈', '🎉'];

  async function generateIdea() {
    setLoading(true);
    setShowCards(false);
    setIdea('');
    setButtonPosition('center');
    setSelectedStep(0); // Always show step 1 by default
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are an expert at generating creative, trending, and detailed startup ideas.' },
            { role: 'user', content: `Generate a startup idea ${keywords ? `related to these keywords: ${keywords}` : ''} and return it in the following format, each on a new line:\nTitle: ...\nTagline: ...\nDescription: ...\nTarget Audience: ...\nDevelopment Time (AI Only): ...\nRoadmap (at least 8 steps):\n1. ...\n2. ...\n3. ...\n4. ...\n5. ...\n6. ...\n7. ...\n8. ...` }
          ],
          max_tokens: 400
        })
      });
      const data = await response.json();
      setIdea(data.choices?.[0]?.message?.content?.trim() || 'No idea generated.');
      setButtonPosition('top');
      setTimeout(() => setShowCards(true), 100); // slight delay for animation
    } catch (err) {
      setIdea('Failed to generate idea.');
      setShowCards(true);
    }
    setLoading(false);
  }

  // Helper to format the idea into title, description, and features
  function formatIdea(ideaText) {
    const lines = ideaText.split(/\n|\r|\u2028|\u2029/).filter(Boolean);
    let title = '';
    let tagline = '';
    let description = '';
    let audience = '';
    let devTime = '';
    let roadmap = [];

    for (const line of lines) {
      if (line.startsWith('Title:')) {
        title = line.replace('Title:', '').trim();
      } else if (line.startsWith('Tagline:')) {
        tagline = line.replace('Tagline:', '').trim();
      } else if (line.startsWith('Description:')) {
        description = line.replace('Description:', '').trim();
      } else if (line.startsWith('Target Audience:')) {
        audience = line.replace('Target Audience:', '').trim();
      } else if (line.startsWith('Development Time')) {
        devTime = line.replace('Development Time (AI Only):', '').trim();
      } else if (line.startsWith('Roadmap:')) {
        // Skip the Roadmap: header
      } else if (/^\d+\./.test(line)) {
        roadmap.push(line.replace(/^\d+\.\s*/, '').trim());
      }
    }

    return { title, tagline, description, audience, devTime, roadmap };
  }

  const formatted = formatIdea(idea);

  // Animation CSS
  const fadeInClass = showCards ? 'fade-in' : '';

  return (
    <div className="container min-vh-100 d-flex flex-column align-items-center bg-white py-5">
      {/* Stylish Title */}
      <div className="w-100 text-center mb-4" style={{marginTop: '1.5rem'}}>
        <span style={{
          fontFamily: 'Segoe UI, Arial, sans-serif',
          fontWeight: 800,
          fontSize: '2.5rem',
          letterSpacing: '1px',
          color: '#222',
          textShadow: '0 2px 8px rgba(76,175,80,0.08)'
        }}>
          <span style={{color: '#43b97a'}}>IdeaSpark</span>: AI-Powered Idea Generator
        </span>
      </div>
      <div className="w-100 d-flex flex-column align-items-center position-relative" style={{minHeight: '200px', flex: 1}}>
        <button 
          className={`btn btn-success btn-lg px-5 py-3 fw-bold mb-4 generate-button ${buttonPosition}`} 
          style={{
            border: '3px solid #000', 
            backgroundColor: '#b6eac7',
            color: '#000',
            position: 'absolute',
            top: buttonPosition === 'top' ? '0' : '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.5s ease-in-out',
            zIndex: 2,
            marginTop: '2rem'
          }} 
          onClick={generateIdea} 
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Generating...
            </>
          ) : 'GENERATE!'}
        </button>
        {showCards && (
        <div className="idea-cards-wrapper text-center mb-5 w-100 fade-in" style={{maxWidth: 1200, marginTop: '100px', border: '2px solid #43b97a', borderRadius: '24px', padding: '2.5rem 2rem', boxShadow: '0 4px 24px rgba(67,185,122,0.06)'}}>
          <div className="row g-3 flex-column justify-content-center align-items-stretch">
            {/* Title and Tagline Card */}
            <div className="col-12">
              <div className={`card shadow-sm border-0 h-100 fade-in-card delay-1`}>
                <div className="card-body">
                  <h4 className="card-title fw-bold mb-2" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>
                    <span role="img" aria-label="idea">💡</span> {formatted.title}
                  </h4>
                  <p className="card-text text-muted" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>{formatted.tagline}</p>
                </div>
              </div>
            </div>
            
            {/* Description Card */}
            <div className="col-12">
              <div className={`card shadow-sm border-0 h-100 fade-in-card delay-2`}>
                <div className="card-body">
                  <h5 className="card-title fw-bold mb-2" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>
                    <span role="img" aria-label="description">📝</span> Description
                  </h5>
                  <p className="card-text" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>{formatted.description}</p>
                </div>
              </div>
            </div>

            {/* Roadmap Section */}
            <div className="col-12">
              <div className={`card shadow-sm border-0 fade-in-card delay-3`}>
                <div className="card-body">
                  <h5 className="card-title fw-bold mb-4" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>
                    <span role="img" aria-label="roadmap">🗺️</span> Development Roadmap
                  </h5>
                  <div className="roadmap-container">
                    <div className="roadmap-line"></div>
                    <div className="roadmap-steps">
                      {formatted.roadmap.map((_, index) => (
                        <button
                          key={index}
                          className={`roadmap-dot ${selectedStep === index ? 'active' : ''}`}
                          onClick={() => setSelectedStep(index)}
                        >
                          {index + 1}
                        </button>
                      ))}
                    </div>
                    <div className="roadmap-content mt-4">
                      <div className="roadmap-step-content">
                        <span className="roadmap-emoji">
                          {roadmapEmojis[selectedStep % roadmapEmojis.length]}
                        </span>
                        <p className="mb-0 text-center">{formatted.roadmap[selectedStep]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Audience and Development Time Cards */}
            <div className="col-12">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className={`card shadow-sm border-0 h-100 fade-in-card delay-4`}>
                    <div className="card-body">
                      <h5 className="card-title fw-bold mb-2" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>
                        <span role="img" aria-label="audience">🎯</span> Target Audience
                      </h5>
                      <p className="card-text" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>{formatted.audience}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className={`card shadow-sm border-0 h-100 fade-in-card delay-5`}>
                    <div className="card-body">
                      <h5 className="card-title fw-bold mb-2" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>
                        <span role="img" aria-label="dev time">⏱️</span> Development Time (AI Only)
                      </h5>
                      <p className="card-text" style={{fontFamily: 'Segoe UI, Arial, sans-serif'}}>{formatted.devTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
      
      {/* Brainstorm Section - Now at the bottom */}
      <div className="text-center mb-3 mt-auto" style={{width: '100%', paddingTop: '2rem'}}>
        <p className="fs-5 mb-1">Brainstormed ideas, but need help putting it together?</p>
        <p className="fs-6">Enter keywords here!</p>
        <div className="d-flex justify-content-center">
          <input 
            type="text" 
            className="form-control border border-dark" 
            style={{width: '70vw', maxWidth: 900, height: 48}}
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="e.g., AI, sustainability, healthcare, education..."
          />
        </div>
      </div>
      <style>{`
        .fade-in {
          opacity: 1;
          transition: opacity 0.7s;
        }
        .d-none {
          opacity: 0;
          pointer-events: none;
        }
        .fade-in-card {
          opacity: 0;
          transform: translateX(-20px);
          transition: opacity 0.7s, transform 0.7s;
        }
        .delay-1 {
          transition-delay: 0.1s;
        }
        .delay-2 {
          transition-delay: 0.2s;
        }
        .delay-3 {
          transition-delay: 0.3s;
        }
        .delay-4 {
          transition-delay: 0.4s;
        }
        .delay-5 {
          transition-delay: 0.5s;
        }
        .generate-button {
          transition: all 0.5s ease-in-out;
        }
        .generate-button:disabled {
          opacity: 0.8;
          cursor: not-allowed;
        }
        .roadmap-container {
          position: relative;
          padding: 20px 0;
          margin: 0 auto;
          max-width: 1000px;
        }
        .roadmap-line {
          position: absolute;
          top: 36px;
          left: 8%;
          right: 8%;
          height: 4px;
          background: #e9ecef;
          z-index: 0;
        }
        .roadmap-steps {
          display: flex;
          justify-content: space-between;
          position: relative;
          z-index: 1;
          padding: 0 40px;
        }
        .roadmap-dot {
          width: 40px;
          height: 40px;
          background: #b6eac7;
          border: 3px solid #000;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .roadmap-dot:hover {
          transform: scale(1.1);
        }
        .roadmap-dot.active {
          background: #e8f5e9;
          color: #000;
          border-color: #4caf50;
        }
        .roadmap-content {
          background: white;
          padding: 20px;
          margin-top: 40px;
        }
        .roadmap-step-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }
        .roadmap-emoji {
          font-size: 2rem;
        }
        .card:hover, .fade-in-card:hover {
          box-shadow: 0 8px 32px rgba(44, 62, 80, 0.28), 0 2px 8px rgba(0,0,0,0.18) !important;
          background-color: inherit !important;
          transform: scale(1.03) !important;
          transition: box-shadow 0.3s, background-color 0.3s, transform 0.3s !important;
        }
      `}</style>
    </div>
  )
}

export default App
