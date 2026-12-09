import { Link, useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { listProyek } from "../data";

export default function ProjectDetail() {
  const location = useLocation();
  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  const { id } = useParams();
  const projectIndex = listProyek.findIndex((item) => item.id === parseInt(id));
  const proyek = listProyek[projectIndex];
  const previousProject = listProyek[projectIndex - 1];
  const nextProject = proyek ? listProyek[projectIndex + 1] : undefined;
  const query = search.trim().toLowerCase();
  const matchingProjects = listProyek.filter((item) =>
    [item.nama, item.desk, item.role, ...item.tools].some((value) =>
      value.toLowerCase().includes(query)
    )
  );

  return (
    <div className="mx-auto max-w-7xl py-5">
      <Link
        to="/#project"
        className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600 text-white mb-6 inline-block text-xs md:text-sm lg:text-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        ← Back to projects
      </Link>
      <div className="grid items-start gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="rounded-xl border border-zinc-300 bg-zinc-200 p-4 dark:border-zinc-700 dark:bg-zinc-800 lg:sticky lg:top-28">
          <h2 className="mb-4 text-lg font-semibold">Explore projects</h2>
          <div role="search" aria-label="Find a project">
            <label htmlFor="project-search" className="mb-2 block text-sm font-medium">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Name or technology"
              className="w-full rounded-lg border border-zinc-400 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
              aria-controls="project-navigation"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-2 min-h-10 rounded px-2 text-sm text-blue-700 underline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-blue-400"
              >
                Clear search
              </button>
            )}
          </div>
          <p className="my-3 text-xs text-zinc-600 dark:text-zinc-400" role="status">
            {matchingProjects.length} of {listProyek.length} projects
          </p>
          <nav id="project-navigation" aria-label="Project navigation" className="max-h-56 overflow-y-auto lg:max-h-[60vh]">
            {matchingProjects.length > 0 ? (
              <ul className="space-y-2 pr-1">
                {matchingProjects.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/projects/${item.id}`}
                      aria-current={item.id === proyek?.id ? "page" : undefined}
                      className={`block rounded-lg border px-3 py-3 text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        item.id === proyek?.id
                          ? "border-blue-700 bg-blue-700 font-semibold text-white dark:border-blue-600 dark:bg-blue-600"
                          : "border-transparent text-zinc-800 hover:bg-zinc-300 dark:text-zinc-200 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {item.nama}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-3 text-sm text-zinc-600 dark:text-zinc-400">
                No projects found. Try another name or technology.
              </p>
            )}
          </nav>
        </aside>
        {proyek ? (
          <article className="min-w-0">
            <img
              src={proyek.gambar}
              alt={proyek.nama}
              className="w-full object-cover mb-6 rounded"
            />
            <h1 className="text-3xl font-bold mb-3">{proyek.nama}</h1>

            <p className="mb-2">
              <strong>Role:</strong> {proyek.role}
            </p>
            <p className="mb-4">
              <strong>Date:</strong> {proyek.date}
            </p>

            <p className="mb-4 opacity-100">{proyek.desk}</p>
            <p className="mb-4 opacity-80">{proyek.desk2}</p>

            <h3 className="text-xl font-semibold mb-2">Tools:</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {proyek.tools.map((tool, i) => (
                <span key={i} className="bg-gray-700 px-3 py-1 rounded text-sm">
                  {tool}
                </span>
              ))}
            </div>
            <h3 className="text-xl font-semibold mb-2">Details:</h3>
            <ul className="list-disc pl-5 mb-4">
              {proyek.details?.map((point, i) => (
                <li key={i} className="mb-1">
                  {point}
                </li>
              ))}
            </ul>
            <h3 className="text-xl font-semibold mb-2">Pages / Features:</h3>
            <ul className="list-disc pl-5 mb-4">
              {proyek.features?.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <div className="flex gap-3">
              {proyek.github && (
                <a
                  href={proyek.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-4 py-2 rounded"
                >
                  GitHub
                </a>
              )}
              {proyek.demo && (
                <a
                  href={proyek.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Demo
                </a>
              )}
            </div>
            <nav aria-label="Previous and next projects" className="mt-8 grid grid-cols-2 gap-3 border-t border-zinc-300 pt-6 dark:border-zinc-700">
              {previousProject && (
                <Link
                  to={`/projects/${previousProject.id}`}
                  className="min-w-0 rounded-xl border border-zinc-300 p-4 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:hover:bg-zinc-800"
                >
                  <span className="mb-2 block text-xs text-zinc-600 dark:text-zinc-400">← Previous project</span>
                  <span className="block break-words text-sm font-medium">{previousProject.nama}</span>
                </Link>
              )}
              {nextProject && (
                <Link
                  to={`/projects/${nextProject.id}`}
                  className="col-start-2 min-w-0 rounded-xl border border-zinc-300 p-4 text-right hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:hover:bg-zinc-800"
                >
                  <span className="mb-2 block text-xs text-zinc-600 dark:text-zinc-400">Next project →</span>
                  <span className="block break-words text-sm font-medium">{nextProject.nama}</span>
                </Link>
              )}
            </nav>
          </article>
        ) : (
          <div className="p-10 text-center" role="status">
            Project not found. Choose a project from the list.
          </div>
        )}
      </div>
    </div>
  );
}
