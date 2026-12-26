export const offsets: Record<string, string> = { "Asia/Jakarta": "+07:00", "Asia/Makassar": "+08:00", "Asia/Jayapura": "+09:00" };
export const dayKey = (d: Date, timeZone: string) => d.toLocaleDateString("en-CA", { timeZone });
export const localInput = (iso: string, timeZone: string) =>
  new Date(iso).toLocaleString("sv-SE", { timeZone }).slice(0, 16).replace(" ", "T");
export const when = (iso: string, allDay: boolean, timeZone: string, hour12: boolean) =>
  new Date(iso).toLocaleString("id-ID", { timeZone, hour12, weekday: "short", day: "numeric", month: "short",
    ...(allDay ? {} : { hour: "2-digit", minute: "2-digit" }) });
export async function prefs(supabase: { from: (t: string) => any }) {
  const { data } = await supabase.from("profiles").select("timezone, time_format, week_start").maybeSingle();
  return { timeZone: (data?.timezone ?? "Asia/Jakarta") as string, hour12: data?.time_format === "12", monday: data?.week_start !== "sunday" };
}
