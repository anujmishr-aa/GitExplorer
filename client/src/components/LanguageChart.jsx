import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  TypeScript: '#2b7489',
  Java: '#b07219',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516'
};

const getLanguageColor = (lang, index) => {
  if (LANGUAGE_COLORS[lang]) {
    return LANGUAGE_COLORS[lang];
  }
  // Fallback colors for other languages
  const fallbacks = ['#8884d8', '#82ca9d', '#ffc658', '#d0ed57', '#a4de6c'];
  return fallbacks[index % fallbacks.length];
};

/**
 * Custom label to render language name and percentage in the pie chart.
 */
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Only show label if percentage is > 5% to avoid clutter
  if (percent < 0.05) return null;

  return (
    <text x={x} y={y} fill="var(--text-secondary, #8b949e)" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="12">
      {`${name} ${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

/**
 * Renders a pie chart showing the distribution of languages across repositories.
 *
 * @param {Object} props
 * @param {Array} props.repos - Array of repository objects.
 */
export default function LanguageChart({ repos }) {
  const data = useMemo(() => {
    if (!repos || repos.length === 0) return [];

    const counts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [repos]);

  if (!data || data.length === 0) return null;

  return (
    <div className="language-chart-container">
      <h2 className="chart-title">Language Distribution</h2>
      <div className="chart-wrapper" style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              label={renderCustomizedLabel}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getLanguageColor(entry.name, index)} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value, name, props) => {
                const total = data.reduce((sum, item) => sum + item.value, 0);
                const percent = ((value / total) * 100).toFixed(1);
                return [`${value} repos (${percent}%)`, name];
              }}
              contentStyle={{ 
                backgroundColor: 'var(--surface, #161b22)', 
                borderColor: 'var(--border, #30363d)',
                color: 'var(--text-primary, #e6edf3)',
                borderRadius: '8px'
              }}
              itemStyle={{ color: 'var(--text-primary, #e6edf3)' }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary, #8b949e)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
