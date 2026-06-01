import React, { useState } from 'react';
import './index.css';

export default function App() {
  const [repoUrl, setRepoUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [feed, setFeed] = useState("Agent standing by. Enter a repository URL to begin audit.");
  const [stats, setStats] = useState({ saved: 0, leaks: 0, mrs: 0 });

  const handleScan = async () => {
    if (!repoUrl) return;
    setIsScanning(true);
    setFeed("[System] Connecting to Google Cloud Agent & GitLab MCP...");
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo_url: repoUrl })
      });
      
      const data = await response.json();
      
      // Simulate real-time updates based on backend response for visual flair
      setTimeout(() => setFeed("[Scanning] Fetching repository tree..."), 500);
      setTimeout(() => {
        setFeed(`[CRITICAL] Found ${data.leaks_found} leaked keys. Flagged for review.`);
        setStats(prev => ({ ...prev, leaks: prev.leaks + data.leaks_found }));
      }, 1500);
      setTimeout(() => {
        setFeed(`[Optimization] Prompt waste identified. Saving $${data.estimated_savings}...`);
        setStats(prev => ({ ...prev, saved: prev.saved + data.estimated_savings }));
      }, 2500);
      setTimeout(() => {
        setFeed(`[Action] ${data.agent_response}`);
        setStats(prev => ({ ...prev, mrs: prev.mrs + data.mrs_opened }));
        setIsScanning(false);
      }, 4000);

    } catch (error) {
      setFeed("[Error] Connection to backend failed.");
      setIsScanning(false);
    }
  };

  return (
    <div className="dashboard-container">
      <h1 style={{ marginBottom: '8px' }}>API Waste Terminator</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Autonomous LLM FinOps & Security Auditor</p>

      <div className="hero-stats">
        <div className="stat-card">
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Estimated Annual Savings</p>
          <h2 className="stat-value">${stats.saved.toLocaleString()}</h2>
        </div>
        <div className="stat-card">
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Critical Leaks Secured</p>
          <h2 className="stat-value" style={{ background: 'linear-gradient(90deg, #fff, var(--danger))', WebkitBackgroundClip: 'text' }}>{stats.leaks}</h2>
        </div>
        <div className="stat-card">
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Auto-Fixes Deployed (MRs)</p>
          <h2 className="stat-value">{stats.mrs}</h2>
        </div>
      </div>

      <div className="scan-section">
        <input 
          type="text" 
          className="scan-input" 
          placeholder="Paste GitLab Repository URL (e.g. gitlab.com/company/core-api)"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
        />
        <button className="btn-scan" onClick={handleScan} disabled={isScanning}>
          {isScanning ? 'AUDITING...' : 'SCAN REPOSITORY'}
        </button>
      </div>

      <div className="live-feed">
        <span style={{ color: 'var(--primary)' }}>&gt;</span> {feed}
      </div>
    </div>
  );
}
