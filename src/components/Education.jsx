const education = [
  {
    place: "United International University",
    study: "Computer Science and Engineering",
    period: "Fall 23", // add your years, for example "2024 – Present"
  },
  {
    place: "Tamirul Millat Kamil Madrasah, Tongi",
    study: "College",
    period: "", // add your years
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-[#0a0f13] px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-3xl font-bold">Education</h2>
        <ol className="border-l border-cyan-400/40">
          {education.map((item) => (
            <li key={item.place} className="relative pb-10 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-2 -left-1.5 size-3 rounded-full bg-cyan-400" />
              <h3 className="text-xl font-semibold">{item.place}</h3>
              <p className="text-gray-300">{item.study}</p>
              {item.period && <p className="text-sm text-cyan-400">{item.period}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}