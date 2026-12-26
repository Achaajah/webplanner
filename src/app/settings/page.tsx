import { createClient } from "@/lib/supabase/server";
import { prefs } from "@/lib/time";
import SettingsForm from "./SettingsForm";

export default async function Settings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const p = await prefs(supabase);
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Pengaturan</h1>
      <SettingsForm id={user!.id} name={user!.user_metadata.display_name ?? user!.user_metadata.full_name ?? "-"} email={user!.email ?? "-"}
        initial={{ timezone: p.timeZone, time_format: p.hour12 ? "12" : "24", week_start: p.monday ? "monday" : "sunday" }} />
    </>
  );
}
