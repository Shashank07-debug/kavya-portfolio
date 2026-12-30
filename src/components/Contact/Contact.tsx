import React, { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { PORTFOLIO_META } from '../../data/projects'
import { MagneticButton } from '../MagneticButton/MagneticButton'

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {})
    }
    setCopiedField(field)
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev))
    }, 2200)
  }

  return (
    <section
      id="contact"
      className="bg-[#EFE8DA] text-[#1E1B18] border-t border-[#D8CCB8] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-[#C9BBA5]">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#A44A32] mb-6">
              <span>Contact</span>
              <span className="h-px w-12 bg-[#A44A32]" />
              <span>Direct Enquiries</span>
            </div>
            <h2 className="font-display font-light text-[clamp(2.8rem,6.4vw,5.8rem)] leading-[0.94] tracking-[-0.015em]">
              Let us build thoughtful,
              <span className="block italic text-[#6B4A32]">context-led spaces.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <p className="text-sm leading-relaxed text-[#5C544B] max-w-xs lg:text-right">
              Reach out directly via email or phone for studio enquiries, collaborations, and portfolio correspondence.
            </p>
          </div>
        </div>

        {/* Email and Phone only */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#C9BBA5] border-b border-[#C9BBA5]">
          {/* Email */}
          <div className="py-10 sm:py-12 md:pr-10 lg:pr-14 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#A44A32] mb-4">
                <Mail size={15} strokeWidth={1.6} />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                  Email
                </span>
              </div>
              <a
                href={`mailto:${PORTFOLIO_META.contact.email}`}
                data-cursor="EMAIL"
                className="group inline-flex items-baseline gap-2 font-display text-[clamp(1.22rem,2.6vw,2.35rem)] font-light text-[#1E1B18] hover:text-[#A44A32] transition-colors whitespace-nowrap leading-snug"
              >
                <span>{PORTFOLIO_META.contact.email}</span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#A44A32] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => handleCopy('email', PORTFOLIO_META.contact.email)}
                ariaLabel="Copy email address"
                cursorLabel="COPY"
                className="inline-flex items-center gap-2.5 border border-[#1E1B18] bg-[#1E1B18] text-[#F7F3EC] px-5 py-3 text-[11px] font-mono-tech uppercase tracking-[0.2em] hover:bg-[#A44A32] hover:border-[#A44A32] transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedField === 'email' ? 'Email Copied' : 'Copy Email'}</span>
              </MagneticButton>
            </div>
          </div>

          {/* Phone */}
          <div className="py-10 sm:py-12 md:pl-10 lg:pl-14 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#A44A32] mb-4">
                <Phone size={15} strokeWidth={1.6} />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                  Phone
                </span>
              </div>
              <a
                href={`tel:${PORTFOLIO_META.contact.phone}`}
                data-cursor="CALL"
                className="group inline-flex items-baseline gap-2.5 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-light tracking-[0.02em] text-[#1E1B18] hover:text-[#A44A32] transition-colors tabular-nums leading-snug"
              >
                <span>{PORTFOLIO_META.contact.phone}</span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#A44A32] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => handleCopy('phone', PORTFOLIO_META.contact.phone)}
                ariaLabel="Copy phone number"
                cursorLabel="COPY"
                className="inline-flex items-center gap-2.5 border border-[#1E1B18]/40 bg-transparent text-[#1E1B18] px-5 py-3 text-[11px] font-mono-tech uppercase tracking-[0.2em] hover:border-[#A44A32] hover:bg-[#A44A32] hover:text-[#F7F3EC] transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedField === 'phone' ? 'Phone Copied' : 'Copy Phone'}</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
