'use client'

import { useState } from 'react'
import EmailModal from './EmailModal'

export default function EmailContactCard() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button className="ccard ccard--btn reveal" onClick={() => setOpen(true)}>
        <span className="ic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 6 9-6"/>
          </svg>
        </span>
        <span className="lab">Email</span>
        <span className="val">neochef.fe@gmail.com</span>
      </button>
      <EmailModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}
