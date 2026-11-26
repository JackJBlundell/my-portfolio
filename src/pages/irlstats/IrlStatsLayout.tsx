import React from 'react';
import { IRL_STATS_LOGO } from '../../data/irlstats';
import './irlstats.css';

// Shared frame for the standalone IRL Stats pages: app branding, no Blundell site navbar/footer (see App.tsx).
const IrlStatsLayout: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div className="irl">
    <header className="irl-header">
      <img className="irl-logo" src={IRL_STATS_LOGO} alt="IRL Stats" width={88} height={88} />
      <div>
        <p className="irl-app-name">IRL Stats</p>
        <h1>{title}</h1>
        {subtitle && <p className="irl-updated">{subtitle}</p>}
      </div>
      <div className="irl-bars" aria-hidden="true">
        <span className="irl-bar strength" />
        <span className="irl-bar cardio" />
        <span className="irl-bar focus" />
      </div>
    </header>

    <main className="irl-body">{children}</main>

    <footer className="irl-footer">
      <img src={IRL_STATS_LOGO} alt="" width={28} height={28} />
      <span>
        IRL Stats by{' '}
        <a href="/" className="irl-maker">
          Blundell Technologies
        </a>
      </span>
    </footer>
  </div>
);

export default IrlStatsLayout;
