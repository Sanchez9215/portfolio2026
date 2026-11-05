import '@/design-systems/xops/tokens.css';

export default function AllRequestsDarkLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="dark" style={{ background: 'var(--xops-surface-page)', minHeight: '100vh' }}>
      {children}
    </div>
  );
}
