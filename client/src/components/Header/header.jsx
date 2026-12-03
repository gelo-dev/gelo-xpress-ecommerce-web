import { createElement } from 'react'
import { HomeIcon, ShoppingBagIcon, InformationCircleIcon, PhoneIcon } from '@heroicons/react/24/outline'
import FooterSection from '../Footer/footerSection'
import ProfileButtonSection from './userProfile/userProfile'
import HomeSection from '../../pages/Home'
import ShopSection from '../../pages/Shop'
import ContactSection from '../../pages/Contact'
import AboutSection from '../../pages/About'

const links = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'shop', label: 'Shop', Icon: ShoppingBagIcon },
  { id: 'about', label: 'About', Icon: InformationCircleIcon },
  { id: 'contact', label: 'Contact', Icon: PhoneIcon },
]

export default function HeaderSection() {
  return (
    <>
      <a href="#main-content" className="skip-link primary-button">Skip to content</a>
      <header className="site-header">
        <div className="site-shell header-inner">
          <a href="#home" aria-label="GeloXpress home">
            <img className="brand-logo" alt="GeloXpress" src="https://res.cloudinary.com/dl1oaa2td/image/upload/v1770411099/GeloExpressLogo_cktzjw.png" />
          </a>
          <nav aria-label="Main navigation" className="desktop-nav">
            {links.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <ProfileButtonSection />
        </div>
      </header>
      <main id="main-content" className="site-shell page-content" tabIndex={-1}>
        <HomeSection />
        <ShopSection />
        <AboutSection />
        <ContactSection />
      </main>
      <FooterSection />
      <nav aria-label="Mobile navigation" className="mobile-nav">
        {links.map(({ id, label, Icon }) => (
          <a key={id} href={`#${id}`}>
            {createElement(Icon, { className: "size-5", "aria-hidden": true })}
            {label}
          </a>
        ))}
      </nav>
    </>
  )
}
