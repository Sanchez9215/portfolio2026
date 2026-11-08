import '../../../../design-systems/xops/tokens.css';
import { ConnectedNavProvider } from '@/design-systems/xops/components/ConnectedNav';

export default function XopsAllSoftwareLayout({ children }: { children: React.ReactNode }) {
  return <ConnectedNavProvider>{children}</ConnectedNavProvider>;
}
