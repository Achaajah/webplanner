import { notFound } from "next/navigation";
import ActivityForm from "@/components/ActivityForm";
import { createClient } from "@/lib/supabase/server";
import { localInput, prefs } from "@/lib/time";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { timeZone } = await prefs(supabase);
  const { data: a } = await supabase.from("activities").select("*").eq("id", id).maybeSingle();
  if (!a) notFound();
  const { data } = await supabase.from("categories").select("id, name").order("name");
  const end = a.is_all_day ? new Date(Date.parse(a.end_at) - 1).toISOString() : a.end_at;
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Edit aktivitas</h1>
      <ActivityForm categories={data ?? []} timezone={timeZone} initial={{
        id: a.id, title: a.title, description: a.description ?? "", category: a.category_id ?? "",
        priority: a.priority, allDay: a.is_all_day,
        start: localInput(a.start_at, timeZone), end: localInput(end, timeZone),
      }} />
    </>
  );
}
