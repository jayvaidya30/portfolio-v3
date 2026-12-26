import { Board } from '@/components/Board';
import { Peek } from '@/components/Peek';
import { Dots } from '@/components/Dots';
import { Plate, Shot } from '@/components/Plate';
import { Signature } from '@/components/Signature';
import { jobs, me, projects as p } from '@/lib/data';

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: me.name, jobTitle: 'Software Engineer',
  url: 'https://jayvaidya.site', email: me.email, sameAs: me.links.map(([, url]) => url),
};

const heading = 'font-serif text-[clamp(23px,2.7vw,31px)] leading-[1.2] tracking-[-0.014em]';

export default function Home() {
  return (
    <main className="mx-auto max-w-[1080px] px-5 pt-7 pb-5 sm:px-10 sm:pt-10 sm:pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[15px]">
        <h1 className="font-medium">{me.name}</h1>
        <nav aria-label="Profiles" className="flex gap-5 text-soft">{me.links.map(([n, u]) => <a key={n} href={u} rel="me" className="no-underline">{n}</a>)}</nav>
      </header>

      <div className="mt-[clamp(64px,12vh,128px)] mb-[clamp(52px,9vh,96px)]">
        <div className="max-w-[25em] space-y-[0.55em] font-serif text-[clamp(23px,2.7vw,31px)] leading-[1.32] tracking-[-0.014em] text-pretty">
          <p>Hi, I’m Jay. I’m a software engineer in Mumbai, building a stock trading platform at PCS.</p>
          <p>I also run <Peek href="https://ezibuilds.com" shot="ezibuilds">EziBuilds</Peek>, a small studio, and I’m finishing a computer science degree in Pune.</p>
        </div>
        <div className="mt-7 -ml-1"><Signature /></div>
      </div>

      <section aria-label="Projects" className="grid gap-x-6 gap-y-11 sm:grid-cols-2 sm:gap-y-14">
        <Plate project={p.moneyplain} wide><Shot src="moneyplain" href={p.moneyplain.url} field="bg-[#2340c7]" wide /></Plate>
        <Plate project={p.drawly}><Board /></Plate>
        <Plate project={p.fraudex}><Dots /></Plate>
        <Plate project={p.onera}><Shot src="onera" href={p.onera.url} field="bg-[#b9ad9f]" /></Plate>
        <Plate project={p.assetflow}><Shot src="assetflow" href={p.assetflow.url} field="bg-[#c9cdf0]" /></Plate>
      </section>

      <div className="mt-[clamp(80px,14vh,150px)] space-y-[clamp(56px,9vh,96px)] text-[15px] leading-[1.55]">
        <section className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
          <h2 className={heading}>Where I’ve worked</h2>
          <ul>
            {jobs.map((j) => (
              <li key={j.name} className="border-t border-line py-4 last:border-b">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3><span className="font-medium">{j.url ? <a href={j.url}>{j.name}</a> : j.name}</span><span className="text-soft">, {j.role}</span></h3>
                  <p className="text-soft tabular-nums">{j.when}</p>
                </div>
                <p className="mt-0.5 text-pretty">{j.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
          <h2 className={heading}>The rest</h2>
          <div className="space-y-4 text-pretty">
            <p>I mostly write TypeScript and Python, with React, Next.js, Node.js, PostgreSQL, Docker and AWS around them.</p>
            <p>I study at Savitribai Phule Pune University, where I have a 9.27 CGPA and graduate in 2027.</p>
            <p>I’ve done three hackathons: <a href="https://github.com/BShubhamxx/pw-hack-money">RIFT’26</a>, <a href="https://gemini3.devpost.com">Gemini 3 with Google DeepMind</a> and Mochatrade (YC P26).</p>
          </div>
        </section>
      </div>

      <footer className="mt-[clamp(80px,14vh,150px)] flex min-h-[clamp(300px,42vw,440px)] flex-col justify-between gap-16 rounded-[10px] bg-[#2340c7] p-[clamp(22px,3.6vw,40px)] text-white selection:bg-white selection:text-[#2340c7]">
        <p className="font-serif text-[clamp(23px,2.7vw,31px)] leading-[1.32] tracking-[-0.014em]">Write to me.</p>
        <div>
          <a href={`mailto:${me.email}`} className="font-serif text-[clamp(24px,5.6vw,64px)] leading-none tracking-[-0.03em] decoration-white/35 underline-offset-[0.14em] wrap-anywhere hover:text-white">{me.email}</a>
          <nav aria-label="Elsewhere" className="mt-7 flex gap-6 text-[15px]">{me.links.map(([n, u]) => <a key={n} href={u} rel="me" className="text-white/80 no-underline hover:text-white hover:underline">{n}</a>)}</nav>
        </div>
      </footer>
    </main>
  );
}
