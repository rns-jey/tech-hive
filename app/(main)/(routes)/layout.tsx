export default async function PageLayout({ children }: { children: React.ReactNode }) {
  return <main className="max-w-360 p-4">{children}</main>;
}
