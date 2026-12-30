import { STORE } from '@/lib/store';

// Server-rendered button. WizardLoader listens for clicks, so each CTA does not hydrate its own client bundle.
export default function WizardButton({ children = STORE.cta, className = 'btn btn-cta', tier }: { children?: React.ReactNode; className?: string; tier?: string; onClick?: () => void }) {
  return <button type="button" className={className} data-open-wizard={tier ?? ''}>{children}</button>;
}
