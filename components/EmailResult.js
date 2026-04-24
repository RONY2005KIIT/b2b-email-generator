'use client';

import { useState } from 'react';
import { Copy, CheckCircle2, ExternalLink, Newspaper } from 'lucide-react';

export default function EmailResult({ email, sources = [] }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  if (!email) return null;

  // Split subject and body
  const lines = email.split('\n');
  const subjectLine = lines.find(l => l.toLowerCase().startsWith('subject:'));
  const bodyLines = lines.filter(l => !l.toLowerCase().startsWith('subject:'));
  const body = bodyLines.join('\n').trim();

  return (
    <div className="result-section">
      <div className="result-header">
        <h2 className="result-title">
          <span className="sparkle-icon">✦</span> Generated Email
        </h2>
        <button
          id="copyBtn"
          onClick={handleCopy}
          className={`copy-btn ${copied ? 'copied' : ''}`}
          title="Copy to clipboard"
        >
          {copied ? (
            <><CheckCircle2 size={16} /> Copied!</>
          ) : (
            <><Copy size={16} /> Copy Email</>
          )}
        </button>
      </div>

      {subjectLine && (
        <div className="subject-chip">
          <span className="subject-label">SUBJECT</span>
          <span className="subject-text">{subjectLine.replace(/^subject:\s*/i, '')}</span>
        </div>
      )}

      <div className="email-body">
        {body}
      </div>

      {sources.length > 0 && (
        <div className="sources-section">
          <div className="sources-header">
            <Newspaper size={14} />
            <span>Research Sources Used</span>
          </div>
          <div className="sources-list">
            {sources.slice(0, 6).map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="source-chip"
              >
                <span className="source-title">{s.title || s.url}</span>
                <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
