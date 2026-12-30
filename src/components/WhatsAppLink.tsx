import { ArrowUpRight } from 'lucide-react';
import { whatsappUrl } from '../config';

type WhatsAppLinkProps = {
  children: string;
  href?: string;
  variant?: 'dark' | 'light';
  className?: string;
};

export function WhatsAppLink({ children, href = whatsappUrl, variant = 'dark', className = '' }: WhatsAppLinkProps) {
  return (
    <a
      className={`button button--${variant} ${className}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children}, buka WhatsApp dengan pesan awal`}
    >
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}
