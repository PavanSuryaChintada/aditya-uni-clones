import { Phone, MessageCircle } from 'lucide-react'
import { AdityaWordmark, AccreditationBadges } from './BrandBadges'
import { HELPLINE_NUMBER, WHATSAPP_URL } from '../data/fallbackData'

export function Header({ onTrackCta, onOpenWhatsApp }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="header-brand-link" aria-label="Aditya University Online Home">
          <AdityaWordmark />
        </a>

        <div className="header-badges-wrap">
          <AccreditationBadges />
        </div>

        <div className="header-actions">
          <a
            href={`tel:+91${HELPLINE_NUMBER}`}
            className="btn-phone-header"
            onClick={() => onTrackCta('phone_call', 'header')}
          >
            <Phone size={15} className="phone-ico" />
            <span>{HELPLINE_NUMBER}</span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp-header"
            onClick={(e) => {
              e.preventDefault()
              onTrackCta('whatsapp', 'header')
              onOpenWhatsApp()
            }}
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  )
}
