import type { Entry } from '@/lib/content';

export function VisionMission({ vision, mission }: { vision: Entry; mission: Entry }) {
  return (
    <section className="band">
      <div className="wrap grid gap-12 md:grid-cols-[1fr_5px_1fr] md:gap-14">
        <div><h2>{vision.name}</h2><p className="mt-5 text-xl leading-relaxed">{vision.body}</p></div>
        <div className="stem-scroll hidden bg-gold md:block" />
        <div><h2>{mission.name}</h2><p className="mt-5 text-xl leading-relaxed">{mission.body}</p></div>
      </div>
    </section>
  );
}
