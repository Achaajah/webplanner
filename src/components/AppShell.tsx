import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import Ornaments from "./Ornaments";
import NavLinks from "./NavLinks";
import Logo from "./Logo";

export default async function AppShell({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <nav className="flex gap-2 overflow-x-auto border-b border-bd bg-sf p-4 md:w-60 md:flex-col md:border-b-0 md:border-r">
        <div className="flex shrink-0 items-center gap-3 font-display text-xl font-bold md:px-2 md:pb-5">
          <Logo /><span className="hidden md:inline">Life Planner</span>
        </div>
        <NavLinks />
      </nav>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="relative z-10 flex items-center justify-end gap-4 border-b border-bd bg-sf px-4 py-4 md:px-8">
          <ThemeToggle />
          <ProfileMenu name={user.user_metadata.display_name ?? user.user_metadata.full_name ?? user.email ?? "User"} email={user.email ?? ""} photo={user.user_metadata.avatar_url} />
        </header>
        <div className="relative flex-1">
          <Ornaments />
          <main className="relative flex flex-col gap-5 p-4 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
