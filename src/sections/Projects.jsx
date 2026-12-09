import { useState } from "react";
import { Link } from "react-router-dom";
import { listProyek } from "../data";

export default function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const visibleProjects = showAllProjects ? listProyek : listProyek.slice(0, 6);

  return (
    <>
      {/* PROJECT */}
      <div className="projects mt-36 scroll-mt-28" id="project"></div>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10 gap-6">
        <div className="lg:max-w-2xl">
          <h1
            className="text-4xl font-bold mb-3"
            data-aos="fadeInUp"
            data-aos-duration="1000"
            data-aos-delay="200"
            data-aos-once="true"
          >
            My Projects
          </h1>
          <p
            className="opacity-70 text-base leading-relaxed"
            data-aos="fadeInUp"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Every project teaches me something about design, logic, or just how
            people use the website. Here are some of the projects I’ve poured my
            time and effort into.
          </p>
        </div>

        <div
          className="flex lg:block"
          data-aos="fadeInUp"
          data-aos-duration="1000"
          data-aos-delay="400"
          data-aos-once="true"
        >
          <a
            href="https://github.com/DinaSeptyP"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-800 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-zinc-700 transition-colors w-full sm:w-auto text-center"
          >
            View GitHub
          </a>
        </div>
      </div>

      <div id="project-list" className="projects-box grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {visibleProjects.map((proyek) => (
          <div
            key={proyek.id}
            className="group rounded-lg overflow-hidden border border-zinc-300 dark:border-zinc-700 hover:shadow-lg cursor-pointer pb-5 pt-0"
            data-aos="fadeInUp"
            data-aos-duration="1000"
            data-aos-delay={proyek.dad}
            data-aos-once="true"
          >
            <img
              src={proyek.gambar}
              alt={proyek.nama}
              className="w-full object-cover group-hover:scale-105 transition-all duration-300"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{proyek.nama}</h3>
              <p className="mb-4 opacity-70 text-sm/loose">{proyek.desk}</p>

              <div className="flex flex-wrap gap-1 mb-7">
                {proyek.tools.map((tool, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-sm bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100 transition-colors duration-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {proyek.github && (
                  <a
                    href={proyek.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700"
                  >
                    GitHub - BE
                  </a>
                )}

                {proyek.github2 && (
                  <a
                    href={proyek.github2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700"
                  >
                    GitHub - FE
                  </a>
                )}

                {proyek.demo && (
                  <a
                    href={proyek.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-600"
                  >
                    Live Demo
                  </a>
                )}

                <Link
                  to={`/projects/${proyek.id}`}
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
                >
                  Project Detail
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      {listProyek.length > 6 && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-400" role="status">
            Showing {visibleProjects.length} of {listProyek.length} projects
          </p>
          <button
            type="button"
            aria-expanded={showAllProjects}
            aria-controls="project-list"
            onClick={() => {
              setShowAllProjects(!showAllProjects);
              if (showAllProjects) {
                document.getElementById("project")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }}
            className="rounded-xl bg-zinc-800 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:bg-zinc-200 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {showAllProjects ? "Show less" : `See more (${listProyek.length - 6})`}
          </button>
        </div>
      )}
      {/* PROJECT */}
    </>
  );
}
