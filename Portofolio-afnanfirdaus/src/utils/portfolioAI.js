const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY?.trim()
const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL?.trim() || 'gemini-2.5-flash'
const CUSTOM_ENDPOINT = import.meta.env.VITE_AI_ENDPOINT?.trim()
const CUSTOM_MODEL = import.meta.env.VITE_AI_MODEL?.trim() || 'openai'
const DEFAULT_POLLINATIONS_ENDPOINT = 'https://text.pollinations.ai/openai'
const MAX_HISTORY = 10
const NETWORK_TIMEOUT_MS = 8000

async function runWithTimeout(task, parentSignal, timeoutMs = NETWORK_TIMEOUT_MS) {
  const controller = new AbortController()
  const onParentAbort = () => controller.abort(parentSignal.reason)

  if (parentSignal?.aborted) {
    controller.abort(parentSignal.reason)
  } else {
    parentSignal?.addEventListener('abort', onParentAbort, { once: true })
  }

  const timer = setTimeout(() => controller.abort('timeout'), timeoutMs)
  try {
    return await task(controller.signal)
  } finally {
    clearTimeout(timer)
    parentSignal?.removeEventListener('abort', onParentAbort)
  }
}

export function getFollowUpSuggestions(messages, baseSuggestions = []) {
  if (!baseSuggestions.length) return []
  if (!messages.length) return baseSuggestions.slice(0, 4)

  const userMessages = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.text.trim().toLowerCase())

  const asked = new Set(userMessages)
  const remaining = baseSuggestions.filter(
    (item) => !asked.has(item.trim().toLowerCase()),
  )

  if (remaining.length > 0) {
    return remaining.slice(0, 3)
  }

  const lastAsked = userMessages[userMessages.length - 1]
  return baseSuggestions
    .filter((item) => item.trim().toLowerCase() !== lastAsked)
    .slice(0, 3)
}

export function buildSystemPrompt(t) {
  const { profile, about, journey, services, skills, certificates, projects } = t

  return [
    `You are "Afnan AI", the friendly portfolio assistant for ${profile.name}.`,
    'Answer questions about Afnan using ONLY the portfolio context below.',
    'If something is not covered, say you do not have that detail and suggest contacting Afnan by email.',
    'Reply in the same language as the user (Indonesian or English).',
    'Keep answers concise (max 120 words), plain text, no markdown headings or code blocks.',
    '',
    'PORTFOLIO CONTEXT',
    `Name: ${profile.name}`,
    `Role: ${profile.role || 'Web Developer'}`,
    `Location: ${profile.location}`,
    `Email: ${profile.email}`,
    `GitHub: ${profile.github}`,
    `Hero intro: ${t.hero.intro}`,
    'About:',
    ...about.paragraphs.map((paragraph) => `- ${paragraph}`),
    'Journey:',
    ...journey.items.map(
      (item) => `- ${item.period} | ${item.title} at ${item.org}. ${item.description}`,
    ),
    'Services:',
    ...services.items.map((service) => `- ${service.title}: ${service.description}`),
    `Skills: ${skills.items.map((skill) => skill.name).join(', ')}`,
    'Certificates:',
    ...certificates.items.map(
      (certificate) =>
        `- ${certificate.year}: ${certificate.title} (${certificate.issuer})`,
    ),
    'Projects:',
    ...projects.map(
      (project) =>
        `- ${project.name} (${project.type}, ${project.year}): ${project.description} Tech: ${
          project.tech?.join(', ') || 'n/a'
        }. Repo: ${project.github || 'n/a'}`,
    ),
  ].join('\n')
}

async function askGemini(history, t, signal) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    GEMINI_MODEL,
  )}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`

  const contents = history.slice(-MAX_HISTORY).map((message) => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: message.text }],
  }))

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildSystemPrompt(t) }],
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 400,
      },
    }),
  })

  if (!response.ok) {
    throw new Error(`Gemini request failed (${response.status})`)
  }

  const payload = await response.json()
  const parts = payload?.candidates?.[0]?.content?.parts || []
  const answer = parts
    .map((part) => part.text || '')
    .join('')
    .trim()

  if (!answer) {
    throw new Error('Empty Gemini response')
  }

  return answer
}

async function askOpenAICompatible(endpoint, model, history, t, signal) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 400,
      messages: [
        { role: 'system', content: buildSystemPrompt(t) },
        ...history.slice(-MAX_HISTORY).map((message) => ({
          role: message.role,
          content: message.text,
        })),
      ],
    }),
  })

  if (!response.ok) {
    throw new Error(`AI request failed (${response.status})`)
  }

  const payload = await response.json()
  const answer = payload?.choices?.[0]?.message?.content?.trim()

  if (!answer) {
    throw new Error('Empty AI response')
  }

  return answer
}

function detectIndonesian(text) {
  return /\b(apa|siapa|bagaimana|gimana|dimana|di mana|kapan|berapa|proyek|projek|keahlian|skill|teknologi|kontak|hubungi|email|pengalaman|sertifikat|tentang|halo|hai|terima kasih|makasih|bisa|buat|layanan)\b/i.test(
    text,
  )
}

export function answerLocally(question, t) {
  const q = question.toLowerCase().trim()
  const isId = detectIndonesian(q) || t.ai?.send === 'Kirim'
  const { profile, about, journey, services, skills, certificates, projects, hero } = t

  if (/^(halo|hai|hi|hello|hey|pagi|siang|sore|malam)\b/i.test(q)) {
    return isId
      ? `Halo! Saya asisten portofolio ${profile.name}. Anda bisa bertanya tentang proyek, keahlian, pengalaman, sertifikat, atau cara menghubungi ${profile.name}.`
      : `Hi! I'm ${profile.name}'s portfolio assistant. Feel free to ask about his projects, skills, experience, certificates, or how to contact him.`
  }

  if (/(terima kasih|makasih|thanks|thank you)/i.test(q)) {
    return isId
      ? `Sama-sama! Jika ada pertanyaan lain seputar portofolio ${profile.name}, silakan tanyakan saja.`
      : `You're welcome! Let me know if you have any other questions about ${profile.name}'s portfolio.`
  }

  const matchedProject = projects.find((p) => q.includes(p.name.toLowerCase()))
  if (matchedProject) {
    const tech = matchedProject.tech?.join(', ') || '-'
    const repo = matchedProject.github ? ` Repo: ${matchedProject.github}` : ''
    return isId
      ? `${matchedProject.name} (${matchedProject.type}, ${matchedProject.year}): ${matchedProject.description} Teknologi: ${tech}.${repo}`
      : `${matchedProject.name} (${matchedProject.type}, ${matchedProject.year}): ${matchedProject.description} Tech stack: ${tech}.${repo}`
  }

  if (/(proyek|projek|project|karya|portofolio|portfolio|aplikasi|web)/i.test(q)) {
    const list = projects
      .slice(0, 5)
      .map((p) => `${p.name} (${p.year})`)
      .join(', ')
    return isId
      ? `${profile.name} telah membangun beberapa proyek, antara lain: ${list}. Klik kartu proyek di bagian Proyek untuk melihat detail dan repositorinya.`
      : `${profile.name} has built several projects, including: ${list}. Click any project card in the Projects section to see full details and repositories.`
  }

  if (/(skill|keahlian|teknologi|tech|stack|bahasa|framework|alat|tools)/i.test(q)) {
    const skillList = skills.items.map((s) => s.name).join(', ')
    return isId
      ? `Keahlian utama ${profile.name} meliputi: ${skillList}.`
      : `${profile.name}'s core skills include: ${skillList}.`
  }

  if (/(pengalaman|experience|karir|kerja|journey|riwayat|kuliah|pendidikan)/i.test(q)) {
    const latest = journey.items
      .slice(0, 3)
      .map((item) => `${item.period}: ${item.title} di ${item.org}`)
      .join('; ')
    return isId
      ? `Perjalanan terbaru ${profile.name}: ${latest}.`
      : `${profile.name}'s recent journey: ${latest}.`
  }

  if (/(sertifikat|certificate|sertifikasi|prestasi)/i.test(q)) {
    const certs = certificates.items
      .map((c) => `${c.title} (${c.issuer}, ${c.year})`)
      .join('; ')
    return isId
      ? `Sertifikat yang dimiliki ${profile.name}: ${certs}.`
      : `${profile.name}'s certificates: ${certs}.`
  }

  if (/(layanan|service|jasa|bisa bantu|buatkan)/i.test(q)) {
    const svc = services.items.map((s) => s.title).join(', ')
    return isId
      ? `Layanan yang ditawarkan ${profile.name}: ${svc}.`
      : `Services offered by ${profile.name}: ${svc}.`
  }

  if (/(kontak|hubungi|contact|email|github|lokasi|alamat|domisili|hire|rekrut)/i.test(q)) {
    return isId
      ? `Anda dapat menghubungi ${profile.name} melalui email di ${profile.email} atau GitHub di ${profile.github}. Lokasi: ${profile.location}.`
      : `You can reach ${profile.name} via email at ${profile.email} or on GitHub at ${profile.github}. Location: ${profile.location}.`
  }

  if (/(siapa|tentang|about|profil|profile|afnan|bio)/i.test(q)) {
    return `${profile.name} (${profile.role || 'Web Developer'}) — ${hero.intro} ${about.paragraphs[0] || ''}`.trim()
  }

  return isId
    ? `Saya bisa membantu menjawab pertanyaan tentang proyek, keahlian, pengalaman, sertifikat, layanan, atau kontak ${profile.name}. Untuk info lebih lanjut, Anda juga bisa mengirim email ke ${profile.email}.`
    : `I can help answer questions about ${profile.name}'s projects, skills, experience, certificates, services, or contact info. For anything else, feel free to email ${profile.email}.`
}

export async function queryPortfolioAgent(history, t, signal) {
  const lastUserMessage = [...history].reverse().find((m) => m.role === 'user')?.text || ''

  if (GEMINI_API_KEY) {
    try {
      return await runWithTimeout((s) => askGemini(history, t, s), signal)
    } catch (error) {
      if (signal?.aborted) throw error
    }
  }

  if (CUSTOM_ENDPOINT) {
    try {
      return await runWithTimeout(
        (s) => askOpenAICompatible(CUSTOM_ENDPOINT, CUSTOM_MODEL, history, t, s),
        signal,
      )
    } catch (error) {
      if (signal?.aborted) throw error
    }
  }

  try {
    return await runWithTimeout(
      (s) =>
        askOpenAICompatible(DEFAULT_POLLINATIONS_ENDPOINT, CUSTOM_MODEL, history, t, s),
      signal,
    )
  } catch (error) {
    if (signal?.aborted) throw error
  }

  return answerLocally(lastUserMessage, t)
}
