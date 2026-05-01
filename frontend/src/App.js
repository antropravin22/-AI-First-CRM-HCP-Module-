import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addMessage } from './store';
import axios from 'axios';
import { Mic, Search, Package, Smile, Meh, Frown, Bot, Navigation } from 'lucide-react';

function App() {
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.crm.messages);
  
  // Get system date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];
  
  // Get system time in HH:MM format
  const now = new Date();
  const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
  
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    dispatch(addMessage({ sender: 'user', text: chatInput }));
    const currentInput = chatInput;
    setChatInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/chat', { message: currentInput });
      dispatch(addMessage({ sender: 'ai', text: response.data.response }));
    } catch (error) {
      dispatch(addMessage({ sender: 'ai', text: "API Error. Is the FastAPI backend running?" }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="page-title">Log HCP Interaction</div>

      <div className="main-layout">
        {/* LEFT COLUMN: FORM */}
        <div className="form-panel">
          <div className="section-header">Interaction Details</div>
          
          <div className="form-row">
            <div className="form-group">
              <label>HCP Name</label>
              <input type="text" className="form-control" placeholder="Search or select HCP..." />
            </div>
            <div className="form-group">
              <label>Interaction Type</label>
              <select className="form-control">
                <option>Meeting</option>
                <option>Video Call</option>
                <option>Email</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" className="form-control" defaultValue="2025-04-19" />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input type="time" className="form-control" defaultValue="19:36" />
            </div>
          </div>

          <div className="form-group">
            <label>Attendees</label>
            <input type="text" className="form-control" placeholder="Enter names or search..." />
          </div>

          <div className="form-group">
            <label>Topics Discussed</label>
            <textarea className="form-control" placeholder="Enter key discussion points..."></textarea>
            <div style={{ marginTop: '8px' }}>
              <button className="btn-secondary">
                <Mic size={14} /> Summarize from Voice Note (Requires Consent)
              </button>
            </div>
          </div>

          <div className="section-header" style={{ marginTop: '24px' }}>Materials Shared / Samples Distributed</div>
          
          <div className="materials-box">
            <div>
              <div style={{ fontSize: '13px', fontWeight: '500', marginBottom: '4px' }}>Materials Shared</div>
              <div className="materials-empty-text">No materials added.</div>
            </div>
            <button className="btn-secondary"><Search size={14} /> Search/Add</button>
          </div>

          <div className="materials-box">
            <div>
              <div style={{ fontSize: '13px', fontWeight: '500', marginBottom: '4px' }}>Samples Distributed</div>
              <div className="materials-empty-text">No samples added.</div>
            </div>
            <button className="btn-secondary"><Package size={14} /> Add Sample</button>
          </div>

          <div className="form-group" style={{ marginTop: '24px' }}>
            <label>Observed/Inferred HCP Sentiment</label>
            <div className="sentiment-options">
              <label className="sentiment-label">
                <input type="radio" name="sentiment" /> <Smile size={16} color="#10b981"/> Positive
              </label>
              <label className="sentiment-label">
                <input type="radio" name="sentiment" defaultChecked /> <Meh size={16} color="#3b82f6"/> Neutral
              </label>
              <label className="sentiment-label">
                <input type="radio" name="sentiment" /> <Frown size={16} color="#ef4444"/> Negative
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Outcomes</label>
            <textarea className="form-control" placeholder="Key outcomes or agreements..."></textarea>
          </div>

          <div className="form-group">
            <label>Follow-up Actions</label>
            <textarea className="form-control" placeholder="Enter next steps or tasks..."></textarea>
            <div className="ai-suggestions">
              <strong>AI Suggested Follow-ups:</strong>
              <div className="ai-link">+ Schedule follow-up meeting in 2 weeks</div>
              <div className="ai-link">+ Send OncoBoost Phase III PDF</div>
              <div className="ai-link">+ Add Dr. Sharma to advisory board invite list</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: AI CHAT */}
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-title"><Bot size={18} /> AI Assistant</div>
            <div className="chat-subtitle">Log interaction via chat</div>
          </div>
          
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`msg-bubble ${msg.sender === 'user' ? 'user' : 'ai'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && <div className="msg-bubble ai">Thinking...</div>}
          </div>

          <form className="chat-input-area" onSubmit={handleChatSubmit}>
            <input 
              type="text" 
              placeholder="Describe interaction..." 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              disabled={isLoading}
            />
            <button type="submit" className="log-btn" disabled={isLoading}>
              <Navigation size={14} style={{ transform: 'rotate(45deg)' }} /> Log
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;