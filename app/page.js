import Image from "next/image";

import { contactLinks, education, experience, featuredProjects, moreProjects, skills } from "@/lib/resume";

// Dark mode follows the visitor's system setting (Tailwind `darkMode: "media"`), so every
// colour below is paired with a `dark:` counterpart.
const muted = "text-neutral-500 dark:text-neutral-400";
const rule = "border-neutral-200 dark:border-neutral-800";
const accentHover = "hover:text-cyan-700 dark:hover:text-cyan-400";
const textLink = `font-medium underline decoration-neutral-300 underline-offset-4 transition hover:decoration-cyan-700 dark:decoration-neutral-700 dark:hover:decoration-cyan-400 ${accentHover}`;

function SectionLabel({ children }) {
  return <h2 className={`font-mono text-xs uppercase tracking-widest ${muted}`}>{children}</h2>;
}

function Media({ project, wide = false }) {
  const shape = wide ? "aspect-[2/1]" : "aspect-[16/10]";
  if (project.image) {
    return (
      <div
        className={`${shape} flex flex-col overflow-hidden rounded-2xl bg-neutral-100 px-6 pt-6 dark:bg-neutral-900 md:px-10 md:pt-10`}
      >
        <Image
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          alt={`Screenshot of ${project.name}`}
          sizes={wide ? "(min-width: 768px) 820px, 100vw" : "(min-width: 768px) 400px, 100vw"}
          priority={wide}
          className="min-h-0 w-full flex-1 rounded-t-lg object-cover object-top shadow-[0_10px_40px_rgba(0,0,0,0.10)] ring-1 ring-black/5 transition duration-500 ease-out group-hover:-translate-y-1.5 dark:brightness-90 dark:ring-white/10"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`${shape} flex flex-col justify-between rounded-2xl bg-neutral-100 p-6 dark:bg-neutral-900 md:p-8`}
    >
      <span className={`font-mono text-xs uppercase tracking-widest ${muted}`}>{project.tag ?? ""}</span>
      <span className="text-4xl font-medium tracking-tight text-neutral-300 transition duration-500 group-hover:text-neutral-400 dark:text-neutral-700 dark:group-hover:text-neutral-600 md:text-5xl">
        {project.name}
      </span>
    </div>
  );
}

function ProjectCard({ project, wide = false }) {
  return (
    <article className={`group flex flex-col gap-5 ${wide ? "md:col-span-2" : ""}`}>
      <Media project={project} wide={wide}/>
      <div className={wide ? "grid gap-3 md:grid-cols-[1fr_1.4fr] md:gap-10" : "flex flex-col gap-3"}>
        <div>
          <h3 className="text-lg font-medium tracking-tight">{project.name}</h3>
          <p className={`text-sm ${muted}`}>
            {project.role} <span className="text-neutral-300 dark:text-neutral-700">·</span> {project.context}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="leading-relaxed text-neutral-700 dark:text-neutral-300">{project.summary}</p>
          <ul
            className={`flex flex-col gap-1.5 border-l pl-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 ${rule}`}
          >
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className={`font-mono text-xs leading-relaxed ${muted}`}>{project.stack.join(" · ")}</p>
          {project.links.length > 0 && (
            <div className="flex gap-5 text-sm">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mx-auto max-w-4xl px-6 pb-24 md:px-8">
        <header className="flex items-center justify-between py-8">
          <div className="flex items-center gap-3">
            <Image
              src="/sam.jpg"
              width={36}
              height={36}
              alt="photo of sam"
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
            <span className="text-sm font-medium">
              Sam <span className={`font-normal ${muted}`}>(Weng Haishi)</span>
            </span>
          </div>
          <nav className={`flex gap-5 text-sm ${muted}`}>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </header>

        <section className="py-14 md:py-24">
          <h1 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight md:text-4xl">
            Software engineer and OrcaCloud lead at OrcaSlicer.{" "}
            <span className="text-neutral-500">
              Full-stack developer who enjoys solving problems and turning ideas into reality.
            </span>
          </h1>
        </section>

        <section>
          <SectionLabel>Selected work</SectionLabel>
          <div className="mt-8 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.name} project={project} wide={index === 0}/>
            ))}
          </div>
        </section>

        <section className="mt-24 md:mt-32">
          <SectionLabel>More projects</SectionLabel>
          <ul className={`mt-6 border-t ${rule}`}>
            {moreProjects.map((project) => (
              <li key={project.name} className={`border-b ${rule}`}>
                <a
                  href={project.links[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-5 md:grid-cols-[15rem_1fr_auto] md:items-baseline md:gap-6"
                >
                  <span className="font-medium transition group-hover:text-cyan-700 dark:group-hover:text-cyan-400">
                    {project.name}
                  </span>
                  <span className={`text-sm ${muted}`}>{project.description.split(". ")[0]}.</span>
                  <span className="hidden text-neutral-300 transition group-hover:text-cyan-700 dark:text-neutral-700 dark:group-hover:text-cyan-400 md:block">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-24 md:mt-32">
          <SectionLabel>Experience</SectionLabel>
          <div className={`mt-6 border-t ${rule}`}>
            {experience.map((job, index) => (
              <details key={job.company} open={index === 0} className={`group border-b ${rule}`}>
                <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 md:grid-cols-[10rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                  <span className={`col-span-2 font-mono text-xs md:col-span-1 ${muted}`}>{job.period}</span>
                  <span>
                    <span className="font-medium">{job.company}</span>
                    <span className={`block text-sm ${muted}`}>{job.role}</span>
                  </span>
                  <span className={`text-xl font-light transition group-open:rotate-45 ${muted}`}>+</span>
                </summary>
                <ul className="flex list-disc flex-col gap-2 pb-6 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-neutral-300 dark:text-neutral-400 dark:marker:text-neutral-700 md:ml-[11.5rem]">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-24 md:mt-32">
          <SectionLabel>Skills</SectionLabel>
          <dl className={`mt-6 border-t ${rule}`}>
            {skills.map((group) => (
              <div key={group.label} className={`grid gap-1 border-b py-4 md:grid-cols-[10rem_1fr] md:gap-6 ${rule}`}>
                <dt className={`text-sm ${muted}`}>{group.label}</dt>
                <dd className="text-sm leading-relaxed">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-24 md:mt-32">
          <SectionLabel>Education</SectionLabel>
          <div className={`mt-6 border-y ${rule}`}>
            {education.map((entry) => (
              <div key={entry.school} className="grid gap-1 py-5 md:grid-cols-[10rem_1fr] md:items-baseline md:gap-6">
                <span className={`font-mono text-xs ${muted}`}>{entry.period}</span>
                <span>
                  <span className="font-medium">{entry.school}</span>
                  <span className={`block text-sm ${muted}`}>{entry.degree}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-24 flex flex-col gap-4 text-sm md:mt-32 md:flex-row md:items-baseline md:justify-between">
          <div className="flex gap-5">
            {contactLinks.map((link) => (
              <a key={link.label} href={link.href} className={textLink}>
                {link.label}
              </a>
            ))}
          </div>
          <p className={muted}>Lifetime PRs: snatch 90kg · clean &amp; jerk 110kg · back squat 185kg</p>
        </footer>
      </div>
    </div>
  );
}
