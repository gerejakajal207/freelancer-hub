import { useState, useEffect, useRef } from 'react';
import { Card, Button, Badge } from '../components/ui';
import Icon from '../components/ui/Icon';
import { PROJECTS, TIME_LOGS } from '../data/mockData';
import './pages.css';

function formatTime(seconds) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function TimerPage() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const billableHours = TIME_LOGS.filter(l => l.billable).reduce((a, l) => a + l.hours, 0);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const handleStop = () => { setRunning(false); setSeconds(0); };

  return (
    <div className="page-content">
      {/* Timer widget */}
      <Card className="timer-card animate-in-1">
        <div className="timer-controls">
          <select className="field-input field-select timer-select">
            {PROJECTS.map(p => <option key={p.id}>{p.name}</option>)}
          </select>
          <input className="field-input timer-task-input" placeholder="What are you working on?" />
        </div>

        <div className="timer-display" style={{ color: running ? 'var(--ink)' : 'var(--ink4)' }}>
          {formatTime(seconds)}
        </div>
        <div className="timer-status">{running ? 'Recording…' : 'Stopped'}</div>

        <div className="timer-buttons">
          <Button
            variant={running ? 'outline' : 'dark'}
            size="lg"
            onClick={() => setRunning(!running)}
          >
            <Icon name={running ? 'pause' : 'play'} size={15} color={running ? 'var(--ink)' : '#fff'} />
            {running ? 'Pause' : 'Start'}
          </Button>
          <Button variant="outline" size="lg" onClick={handleStop}>
            <Icon name="stop" size={15} />
          </Button>
        </div>

        <div className="timer-summary">
          {[['Today', '8.5h'], ['This week', '32h'], ['Billable', `${billableHours}h`]].map(([l, v]) => (
            <div key={l} className="timer-summary-item">
              <div className="timer-summary-label">{l}</div>
              <div className="timer-summary-value serif">{v}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Log table */}
      <Card padding={false} className="animate-in-2">
        <div className="table-toolbar">
          <span className="section-title serif">Log</span>
          <Button variant="outline" size="sm">
            <Icon name="plus" size={12} /> Manual entry
          </Button>
        </div>
        <table className="data-table">
          <thead>
            <tr><th>Project</th><th>Task</th><th>Hours</th><th>Date</th><th>Type</th><th>Value</th></tr>
          </thead>
          <tbody>
            {TIME_LOGS.map(log => (
              <tr key={log.id}>
                <td className="td-strong">{log.project}</td>
                <td>{log.task}</td>
                <td>{log.hours}h</td>
                <td>{log.date}</td>
                <td><Badge variant={log.billable ? 'green' : 'muted'}>{log.billable ? 'Billable' : 'Internal'}</Badge></td>
                <td className="td-amount serif">{log.billable ? `$${(log.hours * 150).toLocaleString()}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
