import React from "react";
import IconDevpunya from "../../assets/icon/Devpunya.png";
import IconTraferr from "../../assets/icon/traferr-logo.png";
import IconKhelgully from "../../assets/icon/KhelgullyGaming.png";

const experiences = [
  
  {
    company: "Devpunya",
    role: "frontend developer",
    date: "May 2025 – Present",
    logo: IconDevpunya,
    link: "https://devpunya.com/",
  },
  {
    company: "Traferr AI Network Inc.",
    role: "frontend developer",
    date: "August 2024 – May 2025",
    logo: IconTraferr,
    link: "https://traferr.com",
  },

];

export default function Experience() {
  return (
    <section className=" text-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-bold mb-6  ">Work Experience</h2>

        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <a
              key={index}
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-transform"
            >
              <div
                key={index}
                className="cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center border border-gray-800 rounded-xl p-4 bg-zinc-800/50"
              >
                {/* Left: Logo + Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{exp.company}</h3>
                    <p className="text-zinc-400 text-sm">{exp.role}</p>
                  </div>
                </div>

                {/* Right: Dates */}
                <div className="mt-4 sm:mt-0">
                  <p className="text-zinc-300 text-sm">{exp.date}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
