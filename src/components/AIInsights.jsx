import { useMemo, useState } from 'react';
import InsightPanel from './InsightPanel.jsx';
import { buildInsightReport } from '../utils/insightEngine.js';
import { InsightIcon, SparkIcon } from './Icons.jsx';

export default function AIInsights({ sales, expenses, inventory }) {
  const [loading, setLoading] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', text: 'Hello! I am your AI decision assistant. You can ask me questions like "Why did expenses increase?" or "What product should I reorder next?"' }
  ]);
  const [feedback, setFeedback] = useState(null);

  const report = useMemo(
    () => buildInsightReport({ sales, expenses, inventory }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sales, expenses, inventory, runCount]
  );

  const regenerate = () => {
    setLoading(true);
    window.setTimeout(() => {
      setRunCount((n) => n + 1);
      setLoading(false);
    }, 900);
  };

  const handleAsk = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    const userQ = question.trim();
    setQuestion('');
    setChatHistory((prev) => [...prev, { role: 'user', text: userQ }]);

    // Simulated dynamic response based on question
    setTimeout(() => {
      let reply = "Based on your latest records, revenue is holding steady while restocking expenses represent the largest cash outflow this cycle.";
      const qLower = userQ.toLowerCase();
      if (qLower.includes('expense') || qLower.includes('cost')) {
        reply = "Looking at your ledger, expenses rose primarily due to Inventory Restock ($620.00) and Staff Wages ($900.00). Utilities remained relatively stable.";
      } else if (qLower.includes('reorder') || qLower.includes('stock') || qLower.includes('inventory')) {
        reply = "Sugar (1kg) and Rice (5kg) are nearing or below their designated reorder thresholds. I suggest prioritizing Sugar first as demand has surged +38.9%.";
      } else if (qLower.includes('best') || qLower.includes('sale') || qLower.includes('sell')) {
        reply = "Rice (5kg) generated the highest revenue ($1,050.00), but Sugar (1kg) had the highest unit sales acceleration (+38.9% vs previous period).";
      }

      setChatHistory((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 600);
  };

  const hasData = sales.length || expenses.length || inventory.length;

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Insights</div>
          <h1 className="page-title">AI Business Insight</h1>
          <p className="page-desc">Plain-language analysis generated from your sales, expense, and inventory records.</p>
        </div>
        <button className="btn btn-primary" onClick={regenerate} disabled={loading || !hasData}>
          <SparkIcon style={{ width: 15, height: 15 }} />
          {loading ? 'Analyzing…' : 'Regenerate insight'}
        </button>
      </div>

      {!hasData ? (
        <div className="neu panel">
          <div className="empty-state">
            <InsightIcon />
            <h4>Nothing to analyze yet</h4>
            <p>Log a few sales, expenses, or inventory items first — insight is generated from what you've recorded.</p>
          </div>
        </div>
      ) : (
        <div className="grid-2">
          <div>
            <InsightPanel report={report} loading={loading} />
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--text-muted)' }}>
              <span>Was this insight helpful?</span>
              <button 
                className="icon-btn" 
                style={{ width: 28, height: 28, color: feedback === 'up' ? 'var(--ink-teal)' : undefined }}
                onClick={() => setFeedback('up')}
              >
                👍
              </button>
              <button 
                className="icon-btn" 
                style={{ width: 28, height: 28, color: feedback === 'down' ? 'var(--ink-coral)' : undefined }}
                onClick={() => setFeedback('down')}
              >
                👎
              </button>
              {feedback && <span style={{ color: 'var(--text-secondary)' }}>Thank you for your feedback!</span>}
            </div>
          </div>

          <div className="neu panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', height: 420 }}>
            <div className="panel-head" style={{ marginBottom: 12 }}>
              <div className="panel-title">
                <SparkIcon className="panel-title-icon" style={{ color: 'var(--ink-violet)' }} />
                Ask Follow-Up Question
              </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingRight: 6, marginBottom: 14 }}>
              {chatHistory.map((msg, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    background: msg.role === 'user' ? 'var(--ink-violet)' : 'var(--bg-well)',
                    color: msg.role === 'user' ? '#fff' : 'var(--text-primary)',
                    padding: '8px 12px',
                    borderRadius: 12,
                    maxWidth: '85%',
                    fontSize: 13,
                    lineHeight: 1.5,
                    border: msg.role === 'user' ? 'none' : '1px solid var(--glass-border)'
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleAsk} style={{ display: 'flex', gap: 8 }}>
              <input 
                type="text" 
                placeholder="e.g. Why did expenses go up?" 
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                style={{ flex: 1, padding: '8px 12px', fontSize: 13, background: 'var(--bg-well)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-sm)', color: '#fff' }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: 13 }}>
                Ask
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
