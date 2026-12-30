import { whatsappUrl } from '../config';

type WhatsAppLinkProps = {
  children: string;
  href?: string;
  variant?: 'dark' | 'light' | 'outline';
  className?: string;
};

export function WhatsAppLink({
  children,
  href = whatsappUrl,
  variant = 'dark',
  className = '',
}: WhatsAppLinkProps) {
  return (
    <a
      className={`ts-button ts-button--${variant} ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children}, buka WhatsApp`}
    >
      {children}
    </a>
  );
}
