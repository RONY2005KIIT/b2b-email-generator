import { motion } from 'framer-motion';

export default function InputColumn({ title, icon: Icon, inputs, onChange, formData }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel"
      style={{ padding: '32px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{ padding: '10px', background: 'var(--bg-tertiary)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
          <Icon size={24} color="var(--accent-primary)" />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{title}</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {inputs.map((input) => (
          <div key={input.id}>
            <label htmlFor={input.id} className="input-label">
              {input.label}
            </label>
            {input.type === 'textarea' ? (
              <textarea
                id={input.id}
                className="input-field"
                placeholder={input.placeholder}
                rows={4}
                value={formData[input.id] || ''}
                onChange={(e) => onChange(input.id, e.target.value)}
                style={{ resize: 'vertical' }}
              />
            ) : (
              <input
                type="text"
                id={input.id}
                className="input-field"
                placeholder={input.placeholder}
                value={formData[input.id] || ''}
                onChange={(e) => onChange(input.id, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
