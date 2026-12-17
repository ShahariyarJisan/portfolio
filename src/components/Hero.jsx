import Photo from "./Photo";

const github = "https://github.com/ShahariyarJisan";
const linkedin = "linkedin.com/in/shahariyarshahan-jisan-3204652b4/";
// Braille dots for J, I, S, A, N
const letters = [["J", [2, 4, 5]], ["I", [2, 4]], ["S", [2, 3, 4]], ["A", [1]], ["N", [1, 3, 4, 5]]];

export default function Hero() {
  const button = "rounded-md border border-cyan-400/60 px-5 py-3 hover:bg-cyan-400/10";

  return (
    <section id="home" className="mx-auto grid min-h-[85vh] max-w-5xl items-center gap-16 px-6 py-16 text-white md:grid-cols-[3fr_2fr]">
      <div>
        <div className="mb-8 flex gap-3" role="img" aria-label="Jisan written in Braille">
          {letters.map(([letter, dots]) => (
            <div key={letter} className="grid grid-cols-2 gap-1">
              {[1, 4, 2, 5, 3, 6].map((n) => (
                <span key={n} className={`size-2 rounded-full ${dots.includes(n) ? "bg-cyan-400" : "bg-white/10"}`} />
              ))}
            </div>
          ))}
        </div>
        <h1 className="text-4xl font-bold leading-tight lg:text-6xl">Shahariyar Shahan Jisan</h1>
        <p className="mt-4 text-xl text-cyan-400">Building Intelligent Solutions Through Code & Creativity.</p>
        <p className="mt-4 max-w-lg text-gray-300">
          Computer Science and Engineering student at United International University, interested in web development, AI and embedded systems.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-md bg-cyan-400 px-5 py-3 font-bold text-black">View projects</a>
          <a href={github} target="_blank" rel="noreferrer" className={button}>GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer" className={button}>LinkedIn</a>
        </div>
      </div>
      <Photo />
    </section>
  );
}