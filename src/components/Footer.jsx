import { Mail, Phone, Clock, MapPin, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

const quickLinks = [
  { name: 'Solutions', href: '#solution' },
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Help', href: '#help' },
  { name: 'Blog', href: '#blog' },
  { name: 'Book Demo', href: '#demo' },
];

const contactInfo = [
  { icon: Mail, text: 'info@buildcontrol.in', href: 'mailto:info@buildcontrol.in' },
  { icon: Phone, text: '+91 76007 15252', href: 'tel:+917600715252' },
  { icon: Clock, text: 'Monday to Saturday 10:30 am To 6:00 pm', href: null },
  { icon: MapPin, text: 'Shilp Aaron, Sindhubhavan Road, Bodakdev, Ahmedabad-380054, Gujarat, India.', href: null },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-muted">
      <div className="container-custom mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Social */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18l6.9 3.45L12 11.09 5.1 7.63 12 4.18zM4 8.82l7 3.5v7.36l-7-3.5V8.82zm9 10.86v-7.36l7-3.5v7.36l-7 3.5z"/>
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold text-primary">
                  build<span className="text-accent">control</span>
                </span>
                <div className="text-xs text-muted-foreground">YOUR CONSTRUCTION YOUR CONTROL</div>
              </div>
            </a>

            <div>
              <h4 className="font-semibold text-primary mb-3">GET IN TOUCH</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg border-2 border-accent text-accent flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary mb-4 text-lg">QUICK LINKS</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="font-semibold text-primary mb-4 text-lg">IMPORTANT LINKS</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms and conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-semibold text-primary mb-4 text-lg">CONTACT US</h4>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <info.icon size={16} className="text-accent" />
                  </div>
                  {info.href ? (
                    <a href={info.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {info.text}
                    </a>
                  ) : (
                    <span className="text-muted-foreground text-sm">{info.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-primary py-4">
        <div className="container-custom mx-auto px-4 text-center text-white text-sm">
          © 2025 www.buildcontrol.in, operated by Shreekunj Softech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
