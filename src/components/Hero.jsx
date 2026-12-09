import { profile } from "../data.js";
import { useTyped } from "../hooks.js";

const link = "border-b border-line pb-px text-[15px] font-semibold hover:border-accent hover:text-accent";

export default function Hero() {
  const typed = useTyped(profile.phrases);
  return (
    <section id="home" className="mx-auto grid w-[min(1040px,100%-40px)] items-center gap-10 py-14 md:grid-cols-[1fr_auto] md:gap-16 md:py-24">
      <div className="md:order-first">
        <p className="mb-5 flex items-center gap-2.5 text-sm text-muted">
          <span className="size-2 rounded-full bg-ok" />
          {profile.availability}
        </p>
        <h1 className="text-[clamp(2.4rem,5.5vw,3.6rem)] font-extrabold leading-[1.1] tracking-tight">{profile.name}</h1>
        <p className="mt-3 min-h-[1.6em] text-[clamp(1.15rem,2.6vw,1.5rem)] font-bold">
          I build <span className="text-accent">{typed}</span>
          <span className="caret ml-0.5 inline-block h-[1.05em] w-0.5 bg-accent align-text-bottom" aria-hidden="true" />
        </p>
        <p className="mt-3.5 max-w-[30ch] text-xl font-semibold leading-snug">{profile.role}</p>
        <p className="mt-4 max-w-[56ch] text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#projects" className="rounded-md bg-accent px-5 py-2.5 text-[15px] font-bold text-bg hover:opacity-90">View projects</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
          <a href={`mailto:${profile.email}`} className={link}>Email</a>
        </div>
      </div>
      <div className="order-first size-[200px] overflow-hidden rounded-full bg-surface outline outline-1 outline-offset-[10px] outline-line md:order-last md:size-[260px]">
        <img src={`${import.meta.env.BASE_URL}images/lahiru.jpg`} alt={`Portrait of ${profile.name}`} className="size-full object-cover object-[center_20%]" />
      </div>
    </section>
  );
}
