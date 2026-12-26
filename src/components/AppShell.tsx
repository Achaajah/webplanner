import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import Ornaments from "./Ornaments";
import NavLinks from "./NavLinks";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

export default async function AppShell({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const name: string = user.user_metadata.display_name ?? user.user_metadata.full_name ?? user.email ?? "User";

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <nav className="hidden w-60 flex-col gap-2 border-r border-bd bg-sf p-4 md:flex">
        <div className="flex items-center gap-3 px-2 pb-5 font-display text-xl font-bold">
          <Logo /><span>Life Planner</span>
        </div>
        <NavLinks />
      </nav>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="relative z-30 flex items-center gap-4 border-b border-bd bg-sf px-4 py-4 md:justify-end md:px-8">
          <ThemeToggle />
          <div className="hidden md:block">
            <ProfileMenu name={name} email={user.email ?? ""} photo={user.user_metadata.avatar_url} />
          </div>
          <MobileMenu name={name} email={user.email ?? ""} photo={user.user_metadata.avatar_url} />
        </header>
        <div className="relative flex-1">
          <Ornaments />
          <main className="relative flex flex-col gap-5 p-4 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
