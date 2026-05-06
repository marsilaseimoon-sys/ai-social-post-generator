import { useState } from 'react';

const PLATFORM_GUIDE = {
  Instagram: 'Engaging, storytelling style. Use line breaks for readability.',
  LinkedIn: 'Professional, value-driven. Start with a hook. No excessive emojis.',
  'Twitter/X': 'Under 280 characters. Punchy and direct.',
  Facebook: 'Friendly, conversational, community-oriented.',
  TikTok: 'Trendy, energetic, relatable. Use popular Gen-Z tone.',
};

const LENGTH_GUIDE = {
  short: 'Keep it under 100 words.',
  medium: '100-200 words.',
  long: '200-300 words.',
};

async function callClaude(systemPrompt, userMsg) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMsg }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  const raw = data.content?.[0]?.text || '';
  return raw.replace(/```json|```/g, '').trim();
}

export function useGeneratePost() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async ({ topic, platform, tone, language, includeEmoji, includeHashtags, postLength }) => {
    setLoading(true); setError(null);
    const systemPrompt = `You are an expert social media content creator for ${platform}.
Platform rules: ${PLATFORM_GUIDE[platform]}
Tone: ${tone} | Length: ${LENGTH_GUIDE[postLength]} | Language: ${language}
Emojis: ${includeEmoji ? 'Include relevant emojis.' : 'No emojis.'}
Hashtags: ${includeHashtags ? 'Include 5-7 hashtags.' : 'No hashtags.'}

Respond ONLY with valid JSON — no markdown, no backticks:
{"post":"text","hashtags":["tag1"],"hook":"opening line","imagePrompt":"detailed AI image generation prompt for this post (describe scene, style, mood, colors)"}`;
    try {
      const clean = await callClaude(systemPrompt, `Create a ${platform} post about: ${topic}`);
      const parsed = JSON.parse(clean);
      return { post: parsed.post || clean, hashtags: parsed.hashtags || [], hook: parsed.hook || '', imagePrompt: parsed.imagePrompt || '', platform, tone, topic, language, createdAt: new Date().toISOString(), id: Date.now() };
    } catch { setError('Error aaya. Dobara try karein.'); return null; }
    finally { setLoading(false); }
  };

  return { generate, loading, error };
}

export function useBulkGenerate() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState([]);

  const generateBulk = async ({ topic, platforms, tone, language, includeEmoji, includeHashtags, postLength }) => {
    setLoading(true); setProgress(0); setResults([]);
    const out = [];
    for (let i = 0; i < platforms.length; i++) {
      const platform = platforms[i];
      const systemPrompt = `You are an expert social media content creator for ${platform}.
Platform rules: ${PLATFORM_GUIDE[platform]}
Tone: ${tone} | Length: ${LENGTH_GUIDE[postLength]} | Language: ${language}
Emojis: ${includeEmoji ? 'Include relevant emojis.' : 'No emojis.'}
Hashtags: ${includeHashtags ? 'Include 5-7 hashtags.' : 'No hashtags.'}
Respond ONLY with valid JSON: {"post":"text","hashtags":["tag1"],"imagePrompt":"AI image prompt"}`;
      try {
        const clean = await callClaude(systemPrompt, `Create a ${platform} post about: ${topic}`);
        const parsed = JSON.parse(clean);
        out.push({ post: parsed.post || clean, hashtags: parsed.hashtags || [], imagePrompt: parsed.imagePrompt || '', platform, tone, topic, language, createdAt: new Date().toISOString(), id: Date.now() + i });
      } catch {
        out.push({ post: 'Error generating post.', hashtags: [], imagePrompt: '', platform, tone, topic, language, createdAt: new Date().toISOString(), id: Date.now() + i });
      }
      setProgress(Math.round(((i + 1) / platforms.length) * 100));
      setResults([...out]);
    }
    setLoading(false);
    return out;
  };

  return { generateBulk, loading, progress, results };
}
