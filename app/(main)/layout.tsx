import AppHeader from "@/components/organisms/AppHeader";

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppHeader />
      {children}
    </>
  );
}
