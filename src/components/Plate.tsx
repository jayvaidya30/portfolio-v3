import Image from 'next/image';

type Project = { name: string; url: string; text: string };

/** A project shown on a flat field, captioned like a figure in a book. */
export function Plate({ project, wide, children }: { project: Project; wide?: boolean; children: React.ReactNode }) {
  return (
    <figure className={`min-w-0 ${wide ? 'sm:col-span-2' : ''}`}>
      {children}
      <figcaption className="mt-3.5 text-[15px] leading-[1.5]">
        <a href={project.url} className="font-medium">{project.name}</a>
        <p className="text-soft">{project.text}</p>
      </figcaption>
    </figure>
  );
}

/** A screenshot rising out of the bottom edge of its field. */
export function Shot({ src, href, field, wide }: { src: string; href: string; field: string; wide?: boolean }) {
  return (
    <a href={href} tabIndex={-1} aria-hidden className={`group block overflow-hidden rounded-[10px] ${field} ${wide ? 'aspect-4/3 sm:aspect-2/1' : 'aspect-4/3'}`}>
      <Image src={`/shots/${src}.webp`} alt="" width={1440} height={900} priority={wide} sizes={wide ? '(min-width:1100px) 800px, 80vw' : '(min-width:640px) 440px, 80vw'}
        className={`rounded-t-[7px] shadow-[0_30px_70px_-20px_#0007] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2.5 motion-reduce:transition-none ${wide ? 'mt-[13%] ml-[11%] w-[112%] max-w-none sm:mx-auto sm:mt-[6.5%] sm:w-[74%]' : 'mt-[13%] ml-[11%] w-[112%] max-w-none'}`} />
    </a>
  );
}
