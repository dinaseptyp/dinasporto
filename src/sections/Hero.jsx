import DataImage from "../data";

export default function Hero() {
  return (
    <>
      {/* HERO */}
      <div
        className="hero grid md:grid-cols-2 pt-10 items-center xl:gap-0 sm:gap-6 gap-6 grid-cols-1"
        id="home"
      >
        <div className="animate__animated animate__fadeInLeft animate__delay-1s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-300 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 w-fit p-4 rounded-2xl transition-colors duration-500">
            <img
              src={DataImage.HeroImage}
              alt="Hero Background"
              className="w-10 rounded-md"
              id="Home"
            ></img>
            <q>Let’s build app that spark a little joy😻</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">Hai, I’m Dina!!</h1>
          {/*
            Previous introduction:
            <p className="mb-6 opacity-80 text-base/loose text-zinc-700 dark:text-zinc-300 transition-colors duration-500">
              I’m a <span className="font-extrabold">Frontend Developer </span>
              who takes on Full Stack work from time to time when needed. I care
              deeply about how people feel when they use a website. I love
              learning new tools, experimenting with fresh ideas, and sometimes
              spending too long tweaking pixels until they feel right. When I’m
              not coding, you’ll probably find me with cats, stargazing, watching
              movies & cat memes, or getting lost in a good playlist 🎧🎸
            </p>
          */}
          <p className="mb-6 opacity-80 text-base/loose text-zinc-700 dark:text-zinc-300 transition-colors duration-500">
            I’m a <span className="font-extrabold">Software Developer </span>
            with strengths in <span className="font-extrabold">product development, research, and problem
            solving</span>. I turn user needs and real-world problems into practical
            applications, from exploring ideas to building and refining
            features. My experience spans iOS and web applications, and I care
            about making software useful and easy to use. When I’m
            not coding, you’ll probably find me with cats, stargazing, watching
            movies & cat memes, or getting lost in a good playlist 🎧🎸
          </p>
          <div className="flex gap-4 items-center">
            <a
              href="https://www.linkedin.com/in/dina-septy-puspayani/"
              className="bg-blue-700 dark:bg-blue-600 p-4 rounded-2xl hover:bg-blue-600 dark:hover:bg-blue-500 sm:gap-4 gap-2 flex items-center justify-center text-white"
            >
              LinkedIn
            </a>
            <a
              href="#project"
              className="bg-zinc-700 dark:bg-zinc-300 text-zinc-100 dark:text-zinc-900 p-4 rounded-2xl hover:bg-zinc-600 dark:hover:bg-zinc-200 transition-colors duration-500"
            >
              Project
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-2s"
        />
      </div>
      {/* HERO */}
    </>
  );
}
