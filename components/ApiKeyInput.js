'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function ApiKeyInput({ value, onChange }) {
  const [show, setShow] = useState(false);

  return (
    <div className="api-key-wrap">
      <input
        id="apiKey"
        type={show ? 'text' : 'password'}
        className="input-field api-key-input"
        placeholder="AIzaSy..."
        value={value}
        onChange={e => onChange(e.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
      <button
        type="button"
        className="eye-toggle"
        onClick={() => setShow(s => !s)}
        title={show ? 'Hide key' : 'Show key'}
        aria-label={show ? 'Hide API key' : 'Show API key'}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
