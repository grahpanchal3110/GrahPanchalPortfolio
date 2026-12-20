import { useState } from 'react';
import { DemoTitle, Options } from './Controls';

const modes = [
  ['Pre-market', 'Prior session', 'Review the previous close and prepare the watchlist.'],
  ['Live', 'Intraday snapshot', 'Summarize price changes during the current session.'],
  ['Entry', 'Condition check', 'Flag a match against the configured entry conditions.'],
  ['Positional', 'Multi-day view', 'Review the trend across several sessions.'],
  ['Close', 'Closing summary', 'Collect the session range and closing movement.'],
];

// Draw an illustrative series for each mode. No external market feed is used.
function SampleChart({ mode }) {
  const points = Array.from({ length: 81 }, (_, n) => {
    const y =
      83 +
      18 * Math.sin(0.21 * n + mode * 2) +
      7 * Math.sin(n * 0.5 + mode) +
      5 * Math.sin(n * 2) -
      0.48 * n;
    return [5 * n, y.toFixed(2)].join(',');
  });
  const path = 'M' + points.join(' L');
  return (
    <svg viewBox="0 0 400 124" aria-hidden="true">
      <defs>
        <linearGradient id="fill" x2="0%" y2="100%">
          <stop stopColor="#46f3d6" stopOpacity=".35" />
          <stop offset="100%" stopColor="#46f3d6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 30h400 M0 60h400 M0 90h400" stroke="#ffffff1f" strokeDasharray="3 4" />
      <path d={path + 'V124 H0 Z'} fill="url(#fill)" />
      <path d={path} fill="none" stroke="#46f3d6" strokeWidth="2.5" />
    </svg>
  );
}

export default function Market() {
  const [mode, setMode] = useState(1);
  const [, title, description] = modes[mode];
  return (
    <>
      <DemoTitle title="Market reports" icon="chart">
        <span>Sample data</span>
      </DemoTitle>
      <Options
        label="Report mode"
        variant="modes"
        choices={modes.map((item) => item[0])}
        selected={mode}
        onSelect={setMode}
      />
      <div className="report" aria-live="polite">
        <h4>{title}</h4>
        <SampleChart mode={mode} />
        <p>{description}</p>
      </div>
    </>
  );
}
