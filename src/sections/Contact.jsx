import { useState } from "react";

const sideQuests = [
  {
    id: "cats",
    label: "Cats",
    emoji: "🐈",
    title: "Under very serious cat supervision.",
    description:
      "Trying to get my chair back from a cat. The cat is the project manager; I just handle the typing.",
  },
  {
    id: "stars",
    label: "Stargazing",
    emoji: "🔭",
    title: "Somewhere under the stars.",
    description:
      "Looking for constellations, collecting big questions, and completely losing track of time. Just one more look up…",
  },
  {
    id: "movies",
    label: "Movies & cat memes",
    emoji: "🍿",
    title: "Here for the plot. Staying for the cat memes.",
    description:
      "A good movie, a very specific recommendation, and an inevitable detour into the internet’s finest cats. Send me your favourites.",
  },
  {
    id: "music",
    label: "Music",
    emoji: "🎧",
    title: "Lost in a playlist. Just one more song.",
    description:
      "A little rock, a favourite song on repeat, and a playlist for every mood. Headphones on, world on pause. There’s always room for one more track. 🎶",
  },
  {
    id: "research",
    label: "Research rabbit holes",
    emoji: "🐇",
    title: "One question. Several open tabs.",
    description:
      "It started with ‘I wonder why…’ and now I’m reading, connecting dots, and finding a new idea to try. Curiosity rarely clocks out.",
  },
];

export default function Contact() {
  const [selectedQuest, setSelectedQuest] = useState(0);
  const quest = sideQuests[selectedQuest];

  const surpriseMe = () => {
    const offset = 1 + Math.floor(Math.random() * (sideQuests.length - 1));
    setSelectedQuest((current) => (current + offset) % sideQuests.length);
  };

  return (
    <>
      {/* CONTACT */}
      <div
        className="contact mt-32 mb-10"
        id="contact"
        data-aos="fadeInUp"
        data-aos-duration="1000"
        data-aos-delay="200"
        data-aos-once="true"
      >
        <section
          aria-labelledby="side-quests-heading"
          className="relative mx-auto mb-8 overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-200 p-6 dark:border-zinc-700 dark:bg-zinc-800 sm:p-8 xl:w-2/3 lg:w-full"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-8 select-none text-9xl text-blue-600/10 dark:text-blue-400/10"
          >
            ✦
          </span>
          <p className="relative mb-3 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            A few little side quests
          </p>
          <h2 id="side-quests-heading" className="relative mb-3 text-2xl font-bold sm:text-3xl">
            Where can you find me?
          </h2>
          <p className="relative mb-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            When I’m not coding, you’ll probably find me…
            <br />
            Pick a side quest. Mini-me will show you around.
          </p>

          <div role="group" aria-label="Choose a side quest" className="relative mb-5 flex flex-wrap gap-2">
            {sideQuests.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selectedQuest === index}
                aria-controls="side-quest-story"
                onClick={() => setSelectedQuest(index)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  selectedQuest === index
                    ? "border-blue-700 bg-blue-700 text-white dark:border-blue-600 dark:bg-blue-600"
                    : "border-zinc-300 bg-zinc-100 text-zinc-700 hover:border-blue-500 hover:bg-white dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-blue-400 dark:hover:bg-zinc-700"
                }`}
              >
                <span aria-hidden="true">{item.emoji}</span>
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="relative rounded-xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40 sm:p-6"
          >
            <div className="grid gap-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center">
              <button
                type="button"
                onClick={surpriseMe}
                aria-label="Let chibi Dina pick another side quest"
                aria-controls="side-quest-story"
                className="group mx-auto block w-44 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-rotate-3 sm:mx-0"
              >
                {/* Sprite sheet: cats, stars, movies / music, research, greeting. */}
                <span aria-hidden="true" className="relative block aspect-square overflow-hidden">
                  <img
                    src="/assets/contact/dina-chibi-side-quests-v2.png"
                    alt=""
                    width="1536"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="pointer-events-none absolute h-[200%] w-[300%] max-w-none select-none"
                    style={{
                      left: `-${(selectedQuest % 3) * 100}%`,
                      top: `-${Math.floor(selectedQuest / 3) * 100}%`,
                    }}
                  />
                </span>
                <span aria-hidden="true" className="mt-2 block text-xs font-medium text-blue-700 group-hover:underline dark:text-blue-400">
                  Psst… tap mini-me!
                </span>
              </button>
              <div id="side-quest-story" role="status" aria-live="polite" aria-atomic="true" className="min-w-0">
                <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {quest.title}
                </h3>
                <p className="min-h-24 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:min-h-16">
                  {quest.description}
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Got a project, a question, or a really good cat meme? Say hello below.
            </p>
            <button
              type="button"
              onClick={surpriseMe}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 dark:hover:bg-blue-950"
            >
              <span aria-hidden="true">🎲</span>
              Surprise me
            </button>
          </div>
        </section>
        <div className="xl:w-2/3 lg:w-full mx-auto p-7 bg-zinc-200 dark:bg-zinc-800 rounded-lg transition-colors duration-500">
          <h1
            className="text-3xl font-bold mb-6 text-zinc-800 dark:text-zinc-100 transition-colors duration-500"
            data-aos="fadeInUp"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            Contact Me
          </h1>
          <p
            className="mb-6 text-zinc-700 dark:text-zinc-300 opacity-70 text-base/loose transition-colors duration-500"
            data-aos="fadeInUp"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Let’s chat! Whether it’s about a project, an idea, or anything, I’d
            love to hear from you. I’m always open to new collaborations and
            creative challenges that spark something fun✌️😄
          </p>
          <form
            action="https://formsubmit.co/dspuspayani@gmail.com"
            method="POST"
            className="grid lg:grid-cols-2 grid-cols-1 gap-6 text-zinc-800 dark:text-zinc-100 transition-colors duration-500"
            data-aos="fadeInUp"
            data-aos-duration="1000"
            data-aos-delay="400"
            data-aos-once="true"
          >
            <input type="hidden" name="_captcha" value="true" />
            <input
              type="text"
              name="_honey"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <input
              type="text"
              name="name"
              placeholder="Name"
              aria-label="Name"
              maxLength={100}
              autoComplete="name"
              className="bg-zinc-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 p-4 rounded-lg border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:border-blue-500 transition-colors duration-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              aria-label="Email"
              maxLength={254}
              autoComplete="email"
              className="bg-zinc-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 p-4 rounded-lg border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:border-blue-500 transition-colors duration-500"
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              aria-label="Subject"
              maxLength={160}
              className="bg-zinc-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 p-4 rounded-lg border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:border-blue-500 lg:col-span-2"
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              aria-label="Message"
              maxLength={5000}
              className="bg-zinc-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 p-4 rounded-lg border border-zinc-300 dark:border-zinc-600 focus:outline-none focus:border-blue-500 lg:col-span-2 h-32 resize-none"
              required
            ></textarea>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 lg:col-span-2">
              You may be asked to complete a quick CAPTCHA check before your message is sent.
            </p>
            <button
              type="submit"
              className="bg-blue-700 hover:bg-blue-600 dark:bg-blue-500 dark:hover:bg-blue-400 text-white p-4 rounded-2xl lg:col-span-2 transition-colors duration-500"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      {/* CONTACT */}
    </>
  );
}
