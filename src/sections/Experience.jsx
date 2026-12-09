import { timelineExperience } from "../data";

export default function Experience() {
  return (
    <>
      {/* TIMELINE */}
      <div
        className="w-full max-w-4xl mx-auto py-12 relative"
        data-aos="fadeInUp"
        data-aos-duration="1000"
        data-aos-delay="300"
        data-aos-once="true"
      >
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"></div>

        <div className="space-y-12">
          {timelineExperience.map((experience, index) => (
            <div
              key={index}
              className={`flex items-center w-full`}
              data-aos="fadeInUp"
              data-aos-duration="1000"
              data-aos-delay={experience.dad}
              data-aos-once="true"
            >
              {experience.side === "left" ? (
                <>
                  <div className="w-1/2 pr-6 text-right">
                    <h3 className="font-semibold">{experience.title}</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-200">
                      {experience.subtitle}
                    </p>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {experience.date}
                    </span>
                    <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                      {experience.skill}
                    </p>
                  </div>
                  <div className="w-1/2"></div>
                </>
              ) : (
                <>
                  <div className="w-1/2"></div>
                  <div className="w-1/2 pl-6 text-left">
                    <h3 className="font-semibold">{experience.title}</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-200">
                      {experience.subtitle}
                    </p>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {experience.date}
                    </span>
                    <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                      {experience.skill}
                    </p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* TIMELINE */}
    </>
  );
}
