export default function Ornaments() {
  const star = "absolute leading-none";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="absolute -right-28 -top-24 h-80 w-80 rounded-full bg-[#8b7bb5]/20" />
      <span className="absolute -bottom-28 -left-32 h-80 w-80 rounded-full bg-accent/20" />
      <span className="absolute -right-12 top-1/2 h-44 w-44 rounded-full border-[14px] border-[#8b7bb5]/20" />
      <span className="absolute -bottom-16 left-1/3 h-40 w-40 rounded-full border-[14px] border-accent/20" />
      <span className="absolute bottom-20 right-8 text-[140px] leading-none text-[#8b7bb5]/25">☁</span>
      <span className="absolute left-6 top-0 text-7xl leading-none text-[#8b7bb5]/25">☁</span>
      <span className={`${star} left-1/3 top-5 text-2xl text-accent`}>✦</span>
      <span className={`${star} right-3 top-1/4 text-3xl text-[#9d8bc7]`}>✦</span>
      <span className={`${star} bottom-6 right-1/4 text-2xl text-[#9d8bc7]`}>✦</span>
      <span className={`${star} bottom-10 left-[14%] text-base text-accent`}>✦</span>
    </div>
  );
}
