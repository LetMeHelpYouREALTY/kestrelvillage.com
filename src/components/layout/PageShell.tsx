import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

type PageShellProps = {
  children: React.ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <SiteHeader />
      <main className="pt-[4.5rem]">{children}</main>
      <SiteFooter />
    </div>
  );
}
