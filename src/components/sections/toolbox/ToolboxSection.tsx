import type { Toolbox } from "@/types";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import ToolHabitat from "./ToolHabitat";

type Props = { toolbox: Toolbox };

export default function ToolboxSection({ toolbox }: Props) {
  const content = (
    <>
      <Reveal>
        <p className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
          {toolbox.headline}
        </p>
      </Reveal>

      <div className="mt-14 border-b border-white/20">
        {toolbox.groups.map((group, gi) => (
          <ToolHabitat key={group.title} group={group} index={gi} />
        ))}
      </div>

    
    </>
  );

  return Section({
    id: "toolbox",
    num: "03",
    title: "Toolbox",
    zone: "twilight",
    from: 200,
    to: 1000,
    children: content,
  } as any);
}
