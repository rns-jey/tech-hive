import Image from "next/image";

export default function AppHeader() {
  return (
    <header className="h-20 p-4 border-b shadow-xs">
      <div className="flex items-center gap-2">
        <Image src="/Logo.svg" height="44" width="44" alt="Tech Hive logo" />
        <span className="text-2xl">Tech Hive</span>
      </div>
    </header>
  );
}
