import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto min-h-screen w-full max-w-[26rem] px-7 pb-20 pt-20 sm:px-8 sm:pt-24">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <Profile />
      <LinkList links={links} />
    </main>
  );
}
