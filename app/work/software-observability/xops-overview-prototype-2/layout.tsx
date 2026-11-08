import '../../../../design-systems/xops/tokens.css';
import { ConnectedNavProvider } from '@/design-systems/xops/components/ConnectedNav';

export default function XopsOverviewPrototype2Layout({ children }: { children: React.ReactNode }) {
  return <ConnectedNavProvider>{children}</ConnectedNavProvider>;
}
