import type { About, Profile } from "@/types";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

type Props = { profile: Profile; about: About };

export default function ProfileSection({ profile, about }: Props) {
  const facts = [
    { label: "Role", value: profile.role },
    { label: "Education", value: profile.education },
    { label: "Based in", value: profile.location },
    {
      label: "Status",
      value: profile.availability.open ? "Open to work" : "Currently busy",
    },
  ];

  return (
    <Section
      id="profile"
      num="02"
      title="Profile"
      zone="sunlight"
      from={0}
      to={200}
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <Reveal>
            <p className="text-3xl font-bold leading-tight sm:text-4xl">
              {about.headline}
            </p>
          </Reveal>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-white">
            {about.paragraphs.map((text, i) => (
              <Reveal key={i} delay={0.1 * (i + 1)}>
                <p
                  className={
                    i === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-[#ffd9a0]"
                      : ""
                  }
                >
                  {text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        
      </div>

      <div className="mt-20 grid gap-5 md:grid-cols-3">
        {about.principles.map((pr, i) => (
          <Reveal key={pr.title} delay={0.1 * i} className="min-w-0">
            <div className="group h-full rounded-2xl border border-white/20 bg-white/[0.07] p-6 transition-colors duration-300 hover:border-glow/60 hover:bg-white/[0.12]">
              <p className="font-mono text-xs uppercase tracking-widest text-glow">
                0{i + 1}
              </p>
              <h3 className="mt-3 text-2xl font-black">{pr.title}</h3>
              <p className="mt-2 text-white/90">{pr.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
