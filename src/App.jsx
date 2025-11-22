import { useState } from 'react';

const styles = {
  body: {
    margin: 0,
    padding: 0,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    backgroundColor: '#0a0a0a',
    color: '#e0e0e0',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    paddingTop: '20px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '10px',
  },
  subtitle: {
    color: '#888',
    fontSize: '1.1rem',
  },
  formCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: '12px',
    padding: '30px',
    marginBottom: '30px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    fontWeight: '500',
    color: '#b0b0b0',
    fontSize: '0.9rem',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#0a0a0a',
    color: '#e0e0e0',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  select: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#0a0a0a',
    color: '#e0e0e0',
    fontSize: '1rem',
    outline: 'none',
    cursor: 'pointer',
    transition: 'border-color 0.3s',
  },
  button: {
    padding: '14px 32px',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#fff',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    width: '100%',
    marginTop: '10px',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '30px',
  },
  adCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    position: 'relative',
  },
  adType: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#667eea',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '16px',
  },
  adHeadline: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '12px',
    lineHeight: '1.3',
  },
  adBody: {
    fontSize: '1rem',
    color: '#b0b0b0',
    lineHeight: '1.6',
    marginBottom: '12px',
  },
  adCta: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#764ba2',
    marginBottom: '16px',
  },
  stats: {
    display: 'flex',
    gap: '15px',
    marginBottom: '12px',
    fontSize: '0.85rem',
    color: '#888',
  },
  copyButton: {
    padding: '10px 20px',
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#fff',
    backgroundColor: '#333',
    border: '1px solid #444',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    width: '100%',
  },
  error: {
    backgroundColor: '#2a1515',
    border: '1px solid #ff4444',
    borderRadius: '8px',
    padding: '16px',
    color: '#ff6b6b',
    marginTop: '20px',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '1.1rem',
    color: '#888',
  },
  passwordContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '20px',
  },
  passwordCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: '12px',
    padding: '40px',
    maxWidth: '400px',
    width: '100%',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  passwordInput: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#0a0a0a',
    color: '#e0e0e0',
    fontSize: '1rem',
    outline: 'none',
    marginBottom: '20px',
  },
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('Restaurant');
  const [targetAudience, setTargetAudience] = useState('');
  const [platform, setPlatform] = useState('Facebook');
  const [tone, setTone] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ads, setAds] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === 'admaster2024') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  const countWords = (text) => {
    return text.trim().split(/\s+/).length;
  };

  const copyToClipboard = async (text, index) => {
    try {
      // Try modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // iOS fallback
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      setError('Failed to copy to clipboard');
    }
  };

  const generateAds = async () => {
    if (!businessName || !targetAudience) {
      setError('Please fill in business name and target audience');
      return;
    }

    setLoading(true);
    setError('');
    setAds(null);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 2000,
          messages: [{
            role: 'user',
            content: `Generate 3 ad variations for a ${businessType} business called "${businessName}".
Target audience: ${targetAudience}
Platform: ${platform}
Tone: ${tone}

Generate exactly 3 ad variations with these specifications:
1. SHORT AD (25-50 words total): Brief and punchy
2. LONG AD (75-125 words total): Detailed and persuasive
3. CTA-FOCUSED AD (30-60 words total): Strong call-to-action emphasis

For each ad, provide in this exact JSON format:
{
  "ads": [
    {
      "type": "Short",
      "headline": "attention-grabbing headline",
      "body": "compelling body text",
      "cta": "clear call-to-action"
    },
    {
      "type": "Long",
      "headline": "attention-grabbing headline",
      "body": "compelling body text",
      "cta": "clear call-to-action"
    },
    {
      "type": "CTA-Focused",
      "headline": "attention-grabbing headline",
      "body": "compelling body text",
      "cta": "clear call-to-action"
    }
  ]
}

Ensure word counts match the requirements. Return ONLY valid JSON, no other text.`
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.content[0].text;

      // Extract JSON from response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format');
      }

      const adsData = JSON.parse(jsonMatch[0]);
      setAds(adsData.ads);
    } catch (err) {
      setError(err.message || 'Failed to generate ads. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{...styles.body, ...styles.passwordContainer}}>
        <div style={styles.passwordCard}>
          <h1 style={{...styles.title, textAlign: 'center', fontSize: '2rem'}}>🔒 Ad Generator</h1>
          <p style={{textAlign: 'center', color: '#888', marginBottom: '24px'}}>
            Enter password to access
          </p>
          <form onSubmit={handlePasswordSubmit}>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.passwordInput}
              autoFocus
            />
            <button type="submit" style={styles.button}>
              Unlock
            </button>
          </form>
          {error && (
            <div style={{...styles.error, marginTop: '16px', textAlign: 'center'}}>
              {error}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Ad Generator</h1>
          <p style={styles.subtitle}>AI-Powered Ad Copy for Your Business</p>
        </header>

        <div style={styles.formCard}>
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Business Name *</label>
              <input
                type="text"
                placeholder="e.g., Joe's Coffee Shop"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Business Type</label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                style={styles.select}
              >
                <option>Restaurant</option>
                <option>Nightclub</option>
                <option>Hotel</option>
                <option>Retail</option>
                <option>Service</option>
                <option>Other</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Target Audience *</label>
              <input
                type="text"
                placeholder="e.g., Young professionals, 25-35"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Platform</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                style={styles.select}
              >
                <option>Facebook</option>
                <option>Instagram</option>
                <option>Google</option>
                <option>LinkedIn</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Tone</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                style={styles.select}
              >
                <option>Professional</option>
                <option>Casual</option>
                <option>Urgent</option>
                <option>Luxury</option>
              </select>
            </div>
          </div>

          <button
            onClick={generateAds}
            disabled={loading}
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {}),
            }}
            onMouseOver={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
            onMouseOut={(e) => !loading && (e.target.style.transform = 'translateY(0)')}
          >
            {loading ? 'Generating Amazing Ads...' : '✨ Generate Ads'}
          </button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {loading && (
          <div style={styles.loading}>
            <div>🎯 Crafting your perfect ads...</div>
          </div>
        )}

        {ads && (
          <div style={styles.resultsGrid}>
            {ads.map((ad, index) => {
              const fullText = `${ad.headline}\n\n${ad.body}\n\n${ad.cta}`;
              const wordCount = countWords(fullText);
              const charCount = fullText.length;

              return (
                <div key={index} style={styles.adCard}>
                  <div style={styles.adType}>{ad.type} Ad</div>
                  <h3 style={styles.adHeadline}>{ad.headline}</h3>
                  <p style={styles.adBody}>{ad.body}</p>
                  <div style={styles.adCta}>→ {ad.cta}</div>
                  <div style={styles.stats}>
                    <span>📝 {wordCount} words</span>
                    <span>📊 {charCount} chars</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(fullText, index)}
                    style={{
                      ...styles.copyButton,
                      backgroundColor: copiedIndex === index ? '#2a5a2a' : '#333',
                      borderColor: copiedIndex === index ? '#4a8a4a' : '#444',
                    }}
                    onMouseOver={(e) => {
                      if (copiedIndex !== index) {
                        e.target.style.backgroundColor = '#444';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (copiedIndex !== index) {
                        e.target.style.backgroundColor = '#333';
                      }
                    }}
                  >
                    {copiedIndex === index ? '✓ Copied!' : '📋 Copy Ad'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
