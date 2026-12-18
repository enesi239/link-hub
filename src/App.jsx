import LinkCard from "./components/LinkCard.jsx";
import { links, profile } from "./data.js";

export default function App() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-14 sm:py-20">
      <header
        className="mb-10 flex flex-col items-center text-center animate-rise motion-reduce:animate-none"
      >
        <div
          aria-hidden="true"
          className="mb-5 flex size-24 items-center justify-center rounded-full border border-line bg-raised text-3xl font-bold tracking-tight text-iris"
        >
          {profile.initials}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-snow">
          {profile.name}
        </h1>
        <p className="mt-3 max-w-sm text-base leading-relaxed text-mist">
          {profile.bio}
        </p>
      </header>

      <nav aria-label="Links">
        <ul className="flex flex-col gap-3">
          {links.map((link, i) => (
            <li key={link.title}>
              <LinkCard link={link} delay={120 + i * 90} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
