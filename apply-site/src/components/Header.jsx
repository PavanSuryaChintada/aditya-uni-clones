import { PhoneCall, Mail, UserCheck } from 'lucide-react'
import { BrandLogo, AccreditationBadges } from './BrandLogo'

export function Header({ activeApplicant, onOpenPortal }) {
  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <div className="header-left">
          <BrandLogo />
          <AccreditationBadges />
        </div>

        <div className="header-right">
          {activeApplicant ? (
            <button type="button" className="header-portal-pill" onClick={onOpenPortal}>
              <UserCheck size={16} />
              <span>{activeApplicant.application_no}</span>
            </button>
          ) : null}
          <div className="admissions-help">
            <div className="admissions-help-title">FOR ADMISSIONS HELP</div>
            <div className="admissions-help-contacts">
              <a href="tel:+917095076664" className="contact-item">
                <span className="contact-icon-circle phone">
                  <PhoneCall size={14} strokeWidth={2.3} />
                </span>
                <span>+91 70950 76664</span>
              </a>
              <a href="mailto:info@adityauniversity.in" className="contact-item">
                <span className="contact-icon-circle mail">
                  <Mail size={14} strokeWidth={2.2} />
                </span>
                <span>info@adityauniversity.in</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
