'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { sendEmail } from '@/app/actions/sendEmail'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function EmailModal({ isOpen, onClose }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)

  const handleClose = useCallback(() => {
    if (status === 'sending') return
    setStatus('idle')
    setErrorMsg('')
    onClose()
  }, [status, onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handler = (e: Event) => { e.preventDefault(); handleClose() }
    dialog.addEventListener('cancel', handler)
    return () => dialog.removeEventListener('cancel', handler)
  }, [handleClose])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.currentTarget)
    const result = await sendEmail(data)
    if (result.success) {
      setStatus('success')
    } else {
      setStatus('error')
      setErrorMsg(result.error ?? 'Une erreur est survenue.')
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="email-modal"
      onClick={(e) => { if (e.target === dialogRef.current) handleClose() }}
    >
      <div className="em-inner">
        {/* Header */}
        <div className="em-head">
          <div>
            <p className="em-label">Nous écrire</p>
            <h2 className="em-title">Envoyer un message</h2>
          </div>
          <button
            className="em-close"
            onClick={handleClose}
            aria-label="Fermer"
            disabled={status === 'sending'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Success state */}
        {status === 'success' ? (
          <div className="em-success">
            <div className="em-success-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 7 9 18l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Message envoyé !</h3>
            <p>Merci pour votre message. Nous vous répondrons dans les plus brefs délais.</p>
            <button className="btn btn--gold" onClick={handleClose}>Fermer</button>
          </div>
        ) : (
          /* Form */
          <form className="em-form" onSubmit={handleSubmit} noValidate>
            <div className="em-row">
              <div className="em-field">
                <label htmlFor="em-name">Votre nom *</label>
                <input
                  id="em-name"
                  name="name"
                  type="text"
                  placeholder="Prénom Nom"
                  required
                  autoComplete="name"
                  disabled={status === 'sending'}
                />
              </div>
              <div className="em-field">
                <label htmlFor="em-email">Votre email *</label>
                <input
                  id="em-email"
                  name="email"
                  type="email"
                  placeholder="vous@exemple.com"
                  required
                  autoComplete="email"
                  disabled={status === 'sending'}
                />
              </div>
            </div>
            <div className="em-field">
              <label htmlFor="em-subject">Sujet *</label>
              <input
                id="em-subject"
                name="subject"
                type="text"
                placeholder="Objet de votre message"
                required
                disabled={status === 'sending'}
              />
            </div>
            <div className="em-field">
              <label htmlFor="em-message">Message *</label>
              <textarea
                id="em-message"
                name="message"
                rows={5}
                placeholder="Décrivez votre projet, vos besoins, vos questions…"
                required
                disabled={status === 'sending'}
              />
            </div>

            {status === 'error' && <p className="em-error">{errorMsg}</p>}

            <div className="em-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={handleClose}
                disabled={status === 'sending'}
              >
                Annuler
              </button>
              <button type="submit" className="btn btn--gold" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <span className="em-spinner" aria-hidden="true"/>
                    Envoi en cours…
                  </>
                ) : (
                  <>Envoyer le message <span className="arr" aria-hidden="true">→</span></>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
