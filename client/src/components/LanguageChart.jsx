import { useMemo } from 'react';

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#2b7489',
  Python:     '#3572A5',
  Java:       '#b07219',
  'C++':      '#f34b7d',
  'C':        '#555555',
  Go:         '#00ADD8',
  Rust:       '#dea584',
  Ruby:       '#701516',
  PHP:        '#4F5D95',
  Swift:      '#F05138',
  Kotlin:     '#A97BFF',
  CSS:        '#563d7c',
  HTML:       '#e34c26',
  Shell:      '#89e051',
  Dart:       '#00B4AB',
};

const getLangColor = (lang, i) => {
  if (LANG_COLORS[lang]) return LANG_COLORS[lang];
  const fallback = ['#8884d8','#82ca9d','#ffc658','#d0ed57','#a4de6c'];
  return fallback[i % fallback.length];
};

export default function LanguageChart({ repos }) {
  const bars = useMemo(() => {
    if (!repos || repos.length === 0) return [];
    const counts = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const total = sorted.reduce((s, [, v]) => s + v, 0);
    return sorted.map(([name, count]) => ({
      name,
      pct: Math.round((count / total) * 100),
    }));
  }, [repos]);

  if (bars.length === 0) return null;

  return (
    <div className="lang-card">
      <div className="lang-card-title">Languages used</div>
      {bars.map((bar, i) => (
        <div className="lang-bar-item" key={bar.name}>
          <div className="lang-bar-header">
            <span className="lang-bar-name">
              <span
                className="lang-bar-dot"
                style={{ background: getLangColor(bar.name, i) }}
                aria-hidden="true"
              />
              {bar.name}
            </span>
            <span className="lang-bar-pct">{bar.pct}%</span>
          </div>
          <div className="lang-bar-track">
            <div
              className="lang-bar-fill"
              style={{
                width: `${bar.pct}%`,
                background: getLangColor(bar.name, i),
              }}
              role="progressbar"
              aria-valuenow={bar.pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${bar.name} ${bar.pct}%`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
