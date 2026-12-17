import { skills } from "../data/about";

export default function Skills() {
  // Show only the groups that have at least one skill
  const groups = Object.entries(skills).filter(([, list]) => list.length > 0);

  return (
    <section id="skills" className="bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-3xl font-bold">Skills</h2>
        {groups.map(([name, list]) => (
          <div key={name} className="grid gap-3 border-t border-white/10 py-5 md:grid-cols-[1fr_2fr]">
            <h3 className="text-gray-400">{name}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((skill) => (
                <li key={skill} className="rounded-md border border-cyan-400/40 px-3 py-1">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}