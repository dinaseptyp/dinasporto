import { listTools } from "../data";

export default function Tools() {
  return (
    <>
      {/* TOOLS */}
      <div className="tools mt-48 py-3" id="tool">
        <h1
          className="text-4xl/snug font-bold"
          data-aos="fadeInUp"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Tools that I use
        </h1>
        <p
          className="opacity-70 text-base/loose"
          data-aos="fadeInUp"
          data-aos-duration="1000"
          data-aos-delay="200"
          data-aos-once="true"
        >
          These are the tools I rely on to bring ideas to life from sketch to
          screen.
        </p>
        <div
          className="tools-box mt-10 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4"
          data-aos="fadeInUp"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          {listTools.map((tool) => (
            <div
              key={tool.id}
              className="group flex items-center gap-4 p-4 rounded-md border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-800 cursor-pointer transition-colors duration-300"
              data-aos="fadeInUp"
              data-aos-duration="1000"
              data-aos-delay={tool.dad}
              data-aos-once="true"
            >
              <img
                src={tool.gambar}
                alt="Tools Image"
                className="w-14 bg-zinc-200 dark:bg-zinc-800 p-1 group-hover:bg-zinc-300 dark:group-hover:bg-zinc-900 transition-colors duration-300"
              ></img>
              <div>
                <h4>{tool.nama}</h4>
                <p className="text-xs">{tool.ket}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* TOOLS */}
    </>
  );
}
