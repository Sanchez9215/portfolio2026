import '@/design-systems/nexus/tokens.css';
import { ConnectedNavProvider } from '@/design-systems/nexus/components/ConnectedNav';

// The prototypes are XOPS products restyled with Nexus, so the XOPS mark lives here, not in the design system.
const xopsLogo = (
  <>
    <img src="/nexus/svg/prototype/XOPSLogo.svg" alt="XOPS" width={81} height={24} className="logo-light" />
    <img src="/nexus/svg/prototype/XOPSLogoDark.svg" alt="XOPS" width={81} height={24} className="logo-dark" />
  </>
);

// Dark is on for every Nexus prototype for now (no toggle yet).
export default function NexusLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="dark" style={{ background: 'var(--nexus-surface-page)', minHeight: '100vh' }}>
      <ConnectedNavProvider logo={xopsLogo}>{children}</ConnectedNavProvider>
    </div>
  );
}
