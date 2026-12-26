import ActivityForm from "@/components/ActivityForm";
import { createClient } from "@/lib/supabase/server";
import { prefs } from "@/lib/time";

export default async function NewActivity({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const { date } = await searchParams;
  const supabase = await createClient();
  const { timeZone } = await prefs(supabase);
  const { data } = await supabase.from("categories").select("id, name").order("name");
  const initial = date ? { start: `${date}T09:00`, end: `${date}T10:00` } : {};
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Tambah aktivitas</h1>
      <ActivityForm categories={data ?? []} timezone={timeZone} initial={initial} />
    </>
  );
}
