// api/analyze-contract.js
// Vercel Serverless Function — runs server-side, API key never touches the browser.
// Automatically available at /api/analyze-contract on both dev and production.

export default async function handler(req, res) {
  // CORS headers — allow requests from same origin
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { contractText } = req.body

  if (!contractText) {
    return res.status(400).json({ error: 'contractText is required' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({
      error: 'ANTHROPIC_API_KEY is not set. Add it in Vercel → Project Settings → Environment Variables.'
    })
  }

  const prompt = `You are a labor rights expert in Jordan. An employee has shared their employment contract with you. Analyze it carefully against Jordanian Labour Law No. 8 of 1996 and Social Security Law No. 1 of 2014.

CONTRACT TEXT:
${contractText}

Return ONLY a valid JSON object with this exact structure. No markdown, no code fences, no explanation — raw JSON only:
{
  "summary": "2-sentence plain-language summary of what this contract is",
  "overallRisk": "High",
  "riskScore": 72,
  "violations": [
    {
      "title": "short title of the violation",
      "clause": "which clause in the contract causes this",
      "problem": "what the contract says vs what the law requires in plain language",
      "law": "the exact law article violated",
      "severity": "Critical",
      "yourRight": "what you are legally entitled to instead"
    }
  ],
  "positives": [
    {
      "title": "what the contract does right",
      "detail": "brief explanation"
    }
  ],
  "keyPoints": [
    "plain-language bullet point about something important the employee must know"
  ],
  "questions": [
    "a question the employee should ask their employer before signing or renewing"
  ],
  "verdict": "one sentence bottom-line verdict on whether this contract is fair, risky, or dangerous"
}

Rules:
- overallRisk must be exactly one of: "Low", "Medium", "High", "Critical"
- riskScore must be a number 0-100 (100 = worst for employee)
- severity for each violation must be exactly one of: "Critical", "High", "Medium"
- Include all real violations you find — do not omit any
- keyPoints should have 3-5 items
- questions should have 3-5 items`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 2048,
        messages: [{ role: 'user', content: prompt }],
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error('Anthropic API error:', response.status, errText)
      return res.status(502).json({ error: `Anthropic API returned ${response.status}` })
    }

    const data = await response.json()
    const raw = (data.content || []).map(b => b.text || '').join('')

    // Strip any accidental markdown fences
    const clean = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim()

    let analysis
    try {
      analysis = JSON.parse(clean)
    } catch (parseErr) {
      console.error('JSON parse error. Raw response:', raw)
      return res.status(500).json({ error: 'AI returned malformed JSON. Please try again.' })
    }

    return res.status(200).json({ analysis })
  } catch (err) {
    console.error('Serverless function error:', err)
    return res.status(500).json({ error: err.message || 'Analysis failed. Please try again.' })
  }
}
