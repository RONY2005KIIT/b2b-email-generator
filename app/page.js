"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Target, Key, Sparkles, Loader2 } from 'lucide-react';
import InputColumn from '@/components/InputColumn';
import EmailResult from '@/components/EmailResult';

export default function Home() {
  const [formData, setFormData] = useState({
    provider: 'gemini',
    apiKey: '',
    baseUrl: 'https://api.openai.com/v1',
    modelName: 'gpt-4o-mini',
    myCompanyName: '',
    myProduct: '',
    theirCompanyName: '',
    prospectPosition: '',
    prospectName: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [resultEmail, setResultEmail] = useState('');
  const [error, setError] = useState('');

  const handleChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleGenerate = async () => {
    setError('');
    setResultEmail('');
    
    if (!formData.apiKey) {
      setError('Please provide your API Key at the top.');
      return;
    }
    if (!formData.myCompanyName || !formData.theirCompanyName) {
      setError('Both your company name and target company name are required.');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate email');
      }
      
      setResultEmail(data.email);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const myCompanyInputs = [
    { id: 'myCompanyName', label: 'Your Company Name *', placeholder: 'e.g. Stripe' },
    { id: 'myProduct', label: 'Product/Service Value Proposition', placeholder: 'e.g. We help businesses accept payments online seamlessly...', type: 'textarea' }
  ];

  const prospectInputs = [
    { id: 'theirCompanyName', label: 'Target Company Name *', placeholder: 'e.g. Shopify' },
    { id: 'prospectName', label: 'Target Prospect Name (Optional)', placeholder: 'e.g. Tobi Lutke' },
    { id: 'prospectPosition', label: 'Target Prospect Title (Optional)', placeholder: 'e.g. VP of E-commerce' }
  ];

  return (
    <main style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          AI B2B Email Generator
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="subtitle"
        >
          Instantly analyze your target prospects and generate high-converting, personalized outreach emails.
        </motion.p>
      </div>

      {/* API Key Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-panel" 
        style={{ padding: '24px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '16px' }}
      >
        <div style={{ padding: '12px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '12px' }}>
          <Key size={24} color="var(--accent-secondary)" />
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor="provider" className="input-label" style={{ color: 'var(--accent-secondary)' }}>AI Provider</label>
          <select
            id="provider"
            className="input-field"
            value={formData.provider}
            onChange={(e) => handleChange('provider', e.target.value)}
            style={{ marginBottom: '16px', border: '1px solid rgba(236, 72, 153, 0.3)', backgroundColor: 'var(--bg-tertiary)' }}
          >
            <option value="gemini">Google Gemini (Built-in Web Search)</option>
            <option value="openai">OpenAI Compatible (OpenAI, Groq, OpenRouter, Local)</option>
          </select>

          <label htmlFor="apiKey" className="input-label" style={{ color: 'var(--accent-secondary)' }}>API Key</label>
          <input
            type="password"
            id="apiKey"
            className="input-field"
            placeholder="Enter your API Key securely here..."
            value={formData.apiKey}
            onChange={(e) => handleChange('apiKey', e.target.value)}
            style={{ border: '1px solid rgba(236, 72, 153, 0.3)' }}
          />

          {formData.provider === 'openai' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
              <div>
                <label htmlFor="baseUrl" className="input-label" style={{ color: 'var(--accent-secondary)' }}>Base URL</label>
                <input
                  type="text"
                  id="baseUrl"
                  className="input-field"
                  placeholder="https://api.openai.com/v1"
                  value={formData.baseUrl}
                  onChange={(e) => handleChange('baseUrl', e.target.value)}
                  style={{ border: '1px solid rgba(236, 72, 153, 0.3)' }}
                />
              </div>
              <div>
                <label htmlFor="modelName" className="input-label" style={{ color: 'var(--accent-secondary)' }}>Model Name</label>
                <input
                  type="text"
                  id="modelName"
                  className="input-field"
                  placeholder="gpt-4o-mini"
                  value={formData.modelName}
                  onChange={(e) => handleChange('modelName', e.target.value)}
                  style={{ border: '1px solid rgba(236, 72, 153, 0.3)' }}
                />
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Inputs Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px', marginBottom: '40px' }}>
        <InputColumn 
          title="Your Company" 
          icon={Building2} 
          inputs={myCompanyInputs} 
          formData={formData} 
          onChange={handleChange} 
        />
        <InputColumn 
          title="Target Prospect" 
          icon={Target} 
          inputs={prospectInputs} 
          formData={formData} 
          onChange={handleChange} 
        />
      </div>

      {/* Error Message */}
      {error && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', borderRadius: '8px', marginBottom: '24px', textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.2)' }}
        >
          {error}
        </motion.div>
      )}

      {/* Generate Button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ maxWidth: '400px', margin: '0 auto' }}
      >
        <button 
          className="btn-primary" 
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} size={24} />
              Analyzing & Generating...
            </>
          ) : (
            <>
              <Sparkles size={24} />
              Generate Magic Email
            </>
          )}
        </button>
      </motion.div>

      {/* Result Section */}
      {resultEmail && <EmailResult email={resultEmail} />}
      
      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}
