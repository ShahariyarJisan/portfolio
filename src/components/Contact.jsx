const email = "shahariyarshahanjisan@gmail.com";
const github = "https://github.com/ShahariyarJisan";
const linkedin = "https://www.linkedin.com/in/shahariyarshahan-jisan-3204652b4/";

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")}`;
    window.location.href = `mailto:${email}?subject=Portfolio message&body=${encodeURIComponent(body)}`;
  }

  const field = "w-full rounded-md border border-white/20 bg-transparent p-3";

  return (
    <section id="contact" className="bg-[#0a0f13] px-6 py-20 text-white">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold">Contact me</h2>
          <p><a className="text-cyan-400" href={`mailto:${email}`}>{email}</a></p>
          <p><a href={github} target="_blank" rel="noreferrer">GitHub</a></p>
          <p><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
          <textarea name="message" required rows="4" placeholder="Your message" aria-label="Your message" className={field} />
          <button className="rounded-md bg-cyan-400 px-6 py-3 font-bold text-black">Write email</button>
        </form>
      </div>
    </section>
  );
}