import { Reveal } from "@/components/ui/Reveal";

// the page's section opener: a quiet lead-in, a heavy headline, a short rule
export function SectionHeading({
  lead,
  title,
}: {
  lead: string;
  title: string;
}) {
  return (
    <Reveal className="flex flex-col items-center text-center">
      <p className="text-base font-semibold text-fog sm:text-lg">{lead}</p>
      <h2 className="mt-1 text-balance font-heading text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem]">
        {title}
      </h2>
      <span aria-hidden="true" className="mt-4 h-1.5 w-16 bg-ink" />
    </Reveal>
  );
}
