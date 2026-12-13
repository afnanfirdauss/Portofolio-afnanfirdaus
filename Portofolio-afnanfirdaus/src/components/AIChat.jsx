import { useEffect, useRef, useState } from 'react'
import { getFollowUpSuggestions, queryPortfolioAgent } from '../utils/portfolioAI.js'

const REQUEST_TIMEOUT = 15000

export default function AIChat({ copy, t }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [value, setValue] = useState('')
  const [pending, setPending] = useState(false)
  const inputRef = useRef(null)
  const fabRef = useRef(null)
  const messagesRef = useRef(null)
  const abortRef = useRef(null)
  const idRef = useRef(0)

  const closePanel = () => {
    abortRef.current?.abort()
    abortRef.current = null
    setPending(false)
    setOpen(false)
    fabRef.current?.focus()
  }

  const clearConversation = () => {
    abortRef.current?.abort()
    abortRef.current = null
    setPending(false)
    setMessages([])
    setValue('')
    inputRef.current?.focus()
  }

  const send = async (raw) => {
    const text = raw.trim()
    if (!text || pending) return

    const userMessage = { id: (idRef.current += 1), role: 'user', text }
    const history = [...messages, userMessage]

    setMessages(history)
    setValue('')
    setPending(true)

    const controller = new AbortController()
    abortRef.current = controller
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

    try {
      const answer = await queryPortfolioAgent(history, t, controller.signal)

      setMessages((previous) => [
        ...previous,
        { id: (idRef.current += 1), role: 'assistant', text: answer },
      ])
    } catch (error) {
      if (error.name !== 'AbortError') {
        setMessages((previous) => [
          ...previous,
          { id: (idRef.current += 1), role: 'assistant', text: copy.error, error: true },
        ])
      }
    } finally {
      clearTimeout(timer)
      if (abortRef.current === controller) {
        abortRef.current = null
        setPending(false)
      }
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    send(value)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      send(value)
    }
  }

  useEffect(() => {
    if (!open || pending) return undefined
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open, pending])

  useEffect(() => {
    if (!open) return undefined
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        abortRef.current?.abort()
        abortRef.current = null
        setPending(false)
        setOpen(false)
        fabRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open])

  useEffect(() => {
    const container = messagesRef.current
    if (!container) return
    container.scrollTop = container.scrollHeight
  }, [messages, pending, open])

  const followUps = !pending ? getFollowUpSuggestions(messages, copy.suggestions) : []

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        className={`chat-fab${open ? ' is-active' : ''}`}
        onClick={() => (open ? closePanel() : setOpen(true))}
        aria-label={open ? copy.close : copy.open}
        aria-expanded={open}
        aria-controls="afnan-ai"
        title={open ? copy.close : copy.open}
      >
        <i className={`bi ${open ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} aria-hidden="true" />
        {!open && <span className="chat-fab-pulse" aria-hidden="true" />}
      </button>

      {open && (
        <section className="chat-panel" id="afnan-ai" role="dialog" aria-label={copy.title}>
          <header className="chat-header">
            <span className="chat-avatar" aria-hidden="true">
              <i className="bi bi-robot" />
            </span>
            <div className="chat-head-text">
              <strong>{copy.title}</strong>
              <span className="chat-status">
                <span className="chat-status-dot" aria-hidden="true" />
                {copy.subtitle}
              </span>
            </div>
            <button
              type="button"
              className="chat-icon-btn"
              onClick={clearConversation}
              aria-label={copy.clear}
              title={copy.clear}
            >
              <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="chat-icon-btn"
              onClick={closePanel}
              aria-label={copy.close}
              title={copy.close}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </header>

          <div className="chat-messages" ref={messagesRef} aria-live="polite">
            <div className="chat-msg is-assistant">
              <span className="chat-msg-bubble">{copy.welcome}</span>
            </div>

            {messages.map((message) => (
              <div
                className={`chat-msg is-${message.role}${message.error ? ' is-error' : ''}`}
                key={message.id}
              >
                <span className="chat-msg-bubble">{message.text}</span>
              </div>
            ))}

            {pending && (
              <div className="chat-msg is-assistant">
                <span className="chat-msg-bubble chat-typing" aria-label={copy.typing}>
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}
          </div>

          {followUps.length > 0 && (
            <div className="chat-suggestions">
              {followUps.map((suggestion) => (
                <button type="button" key={suggestion} onClick={() => send(suggestion)}>
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              className="chat-input"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={copy.placeholder}
              rows={1}
              maxLength={500}
              aria-label={copy.placeholder}
            />
            <button
              type="submit"
              className="chat-send"
              aria-label={copy.send}
              disabled={pending || !value.trim()}
            >
              <i className="bi bi-send-fill" aria-hidden="true" />
            </button>
          </form>

          <p className="chat-disclaimer">{copy.disclaimer}</p>
        </section>
      )}
    </>
  )
}
