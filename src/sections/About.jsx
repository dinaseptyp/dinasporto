import DataImage from "../data";

export default function About() {
  return (
    <>
      {/* ABOUT */}
      <div className="about mt-40 py-5" id="about"></div>
      <div className="xl:w-2/3 lg:w-full mx-auto p-7 bg-zinc-200 dark:bg-zinc-800 rounded-lg transition-colors duration-500">
        <img
          src={DataImage.HeroImage}
          alt="About Image"
          className="w-12 rounded-md sm:hidden mb-10"
        />
        <h1 className="text-3xl font-bold mb-6">About Me</h1>
        {/*
          Previous About Me:
          <p className="mb-6 opacity-70 text-base/loose text-justify text-zinc-900 dark:text-zinc-100">
            Hi! I’m Dina Septy Puspayani, a web developer and tech enthusiast from
            Indonesia. I love building things that look good and feel good to use
            like clean layouts, intuitive flow, and just the right amount of
            polish. I care about the small details that make a website easier to
            navigate and more enjoyable to explore. I also love exploring new
            ideas and learning along the way. To me, good design and good code go
            hand in hand, both tell a story about how something feels to use.
            'Cause when curiosity leads, code follows~
          </p>
        */}
        <p className="mb-6 opacity-70 text-base/loose text-justify text-zinc-900 dark:text-zinc-100">
          Hi! I’m Dina Septy Puspayani, a Software Developer from Indonesia.
          I like understanding a problem before deciding what to build.
          Through user interviews, observation, and requirements definition,
          I connect what people need with what an application should do.
          I build features, explore Apple-native technologies, and work across research, design, and development to refine the experience. I care about both why a
          product should exist and how to bring it to life through software. I also love exploring new ideas and learning along the way. To me, good design and good code go hand in hand, both tell a story about how something feels to use. 'Cause when curiosity leads, code follows~
        </p>
        <div className="flex items-center justify-between">
          <img
            src={DataImage.HeroImage}
            alt="About Image"
            className="w-12 rounded-md sm:block hidden"
          />
          <div className="flex items-center gap-6 text-zinc-800 dark:text-zinc-100 transition-colors duration-500">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                20<span className="text-blue-500 dark:text-blue-600">+</span>
              </h1>
              <p>Projects built</p>
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">
                10<span className="text-blue-500 dark:text-blue-600">+</span>
              </h1>
              <p>Team Collaborations</p>
            </div>
          </div>
        </div>
      </div>
      {/* ABOUT */}
    </>
  );
}
