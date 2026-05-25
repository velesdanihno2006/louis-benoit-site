import { siInstagram, siTelegram, siVk } from "simple-icons";

type BrandIconProps = {
  path: string;
  title: string;
};

function BrandIcon({ path, title }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <title>{title}</title>
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export function TelegramIcon() {
  return <BrandIcon path={siTelegram.path} title="Telegram" />;
}

export function InstagramIcon() {
  return <BrandIcon path={siInstagram.path} title="Instagram" />;
}

export function VkIcon() {
  return <BrandIcon path={siVk.path} title="VK" />;
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon" fill="none">
      <path
        d="M4 7.5C4 6.67157 4.67157 6 5.5 6H18.5C19.3284 6 20 6.67157 20 7.5V16.5C20 17.3284 19.3284 18 18.5 18H5.5C4.67157 18 4 17.3284 4 16.5V7.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M5 8L12 13.5L19 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="close-icon" fill="none">
      <path d="M7 7L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 7L7 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
