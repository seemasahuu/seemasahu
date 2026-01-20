import React, { useState } from "react";
import AiIcon from "../../assets/icon/AiIcon4.png";
import Project1 from "../../assets/projects/Notes.png";
import Project2 from "../../assets/projects/Examhint.png";
import Project3 from "../../assets/projects/Ecommerce.png";
import Project4 from "../../assets/projects/TraferrAi.png";
import Project7 from "../../assets/projects/Video-saver.png";
import Project9 from "../../assets/projects/ResumeMaker.png";

const toEmbedURL = (url) => {
  if (!url) return "";
  const isShort = url.includes("youtu.be");
  const id = isShort
    ? url.split("/").pop().split("?")[0]
    : url.split("v=")[1]?.split("&")[0];
  return `https://www.youtube.com/embed/${id}`;
};
const projects = [
  {
    title: "Do It Notes",
    description: "Attractive Task/Notes Manager app to create, edit, complete, delete, and view tasks with custom SweetAlert error/confirmation alerts.",
    image: Project1,
    video: "https://www.youtube.com/watch?v=EqWvFHZCShA&ab_channel=ShravanMeena",
    isAi: true,
  },
  {
    title: "Examhint",
    description: "ExamHint is an online learning platform where you can search and study exam topics anytime, anywhere with an easy and clean interface.",
    image: Project2,
    isAi: true,
  },
  {
    title: "Ecommerce Website",
    description: "Modern Ecommerce website UI showing latest products with search, ratings, pricing, cart, and sign-in functionality.",
    image: Project3,
    isAi: true,
  },  
  {
    title: "Traferr AI Network",
    description: "Social networking app with AI-powered recommendations. Users can explore profiles, follow others, and subscribe.",
    image: Project4,    isAi: true,
  },
 {
    title: "Video Saver",
    description: "Video editing platform with split, trim, and avatar/video overlay features. Built with an intuitive timeline UI.",
    image: Project7,
  },
  
  {
    title: "Resume Maker",
    description: "Build and export polished resumes in PDF format. Includes custom sections and secure password access.",
    image: Project9,
  },
];


export default function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="relative bg-zinc-900 text-white p-6 overflow-hidden">
      <div className={`max-w-3xl mx-auto ${selectedProject ? "blur-sm pointer-events-none select-none" : ""}`}>
        <h2 className="text-xl font-bold mb-1 text-left">My Projects</h2>
        <p className="mb-8 text-sm font-bold text-zinc-400">
          These are some of my selective projects. You can get a brief idea about my work.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer rounded-xl overflow-hidden bg-zinc-800/50 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-800"
            >
              <div className="relative w-full">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full object-contain rounded-t-xl"
                />
                {project.isAi && (
                  <img
                    src={AiIcon}
                    alt="AI Icon"
                    className="absolute top-1 right-1 w-4 h-4 filter brightness-0 invert"
                  />
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-zinc-300 line-clamp-3">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overlay & Drawer */}
      {selectedProject && (
        <>
          {/* 🔴 Dim + blur background */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setSelectedProject(null)}
          />

          {/* 🟢 Drawer */}
          <div className="fixed top-0 right-0 w-full sm:w-[700px] h-full bg-zinc-800 text-white p-6 shadow-lg z-50 overflow-y-auto transition-all duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold ">{selectedProject.title}</h2>
              <button
                className="text-sm text-white hover:text-red-400"
                onClick={() => setSelectedProject(null)}
              >
                Close ✕
              </button>
            </div>

            {/* Project Image */}
            <div className="w-full mb-4 rounded-lg overflow-hidden bg-zinc-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>

            {/* Video if available */}
            {selectedProject.video && (
              <div className="aspect-video w-full mb-4 rounded overflow-hidden">
                <iframe
                  src={toEmbedURL(selectedProject.video)}
                  title="Project Video"
                  frameBorder="0"
                  allowFullScreen
                  className="w-full h-full rounded-lg"
                ></iframe>
              </div>
            )}

            {/* Description */}
            <div className="text-sm leading-relaxed text-zinc-300 space-y-2">
              <p className="text-base">{selectedProject.description}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
