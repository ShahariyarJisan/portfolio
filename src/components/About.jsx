import { about } from "../data/about";

export default function About() {
  return (
    <section id="about" className="bg-black px-6 py-20 text-white">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-bold">About me</h2>
        <div className="space-y-6 leading-relaxed text-gray-300">
          <p className="text-xl text-white">{about.intro}</p>
          <div>
            <h3 className="font-semibold text-cyan-400">What interests me</h3>
            <p>{about.interests}</p>
          </div>
          <div>
            <h3 className="font-semibold text-cyan-400">How I solve problems</h3>
            <p>{about.approach}</p>
          </div>
        </div>
      </div>
    </section>
  );
}