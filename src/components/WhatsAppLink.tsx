import { whatsappUrl } from '../config';

type WhatsAppLinkProps = {
  children: string;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
};

export function WhatsAppLink({
  children,
  href = whatsappUrl,
  variant = 'primary',
  className = '',
}: WhatsAppLinkProps) {
  return (
    <a
      className={`ui-btn ui-btn--${variant} ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children}, buka WhatsApp`}
    >
      {children}
    </a>
  );
}
