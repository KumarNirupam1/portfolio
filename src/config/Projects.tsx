import { type Project } from "../types/projects.ts";
import felixAI from "../assets/felixAI.png";

import { FaReact } from "react-icons/fa";
import {
  SiTailwindcss,
  SiVercel,
  SiJavascript,
  SiPostgresql,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiResend,
  SiNextdotjs,
  SiTypescript,
  SiElectron,
  SiDocker,
  SiDeepgram,
} from "react-icons/si";

export const projects: Project[] = [
  {
    title: "FelixAI",
    description:
      "An AI companion that doesn't forget — screen-aware desktop assistant with self-hosted Cognee knowledge graph memory, vision, and voice.",
    image: felixAI,
    video: "",
    link: "https://felix-ai-three.vercel.app",
    technologies: [
      {
        name: "Electron",
        icon: <SiElectron />,
        color: "text-cyan-500",
      },
      {
        name: "TypeScript",
        icon: <SiTypescript />,
        color: "text-blue-500",
      },
      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
      },
      {
        name: "Next.js",
        icon: <SiNextdotjs />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Docker",
        icon: <SiDocker />,
        color: "text-blue-400",
      },
      {
        name: "Deepgram",
        icon: <SiDeepgram />,
        color: "text-green-500",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
    ],
    github: "https://github.com/KumarNirupam1/FelixAI",
    live: "https://felix-ai-three.vercel.app",
    details: true,
    projectDetailsPageSlug: "/projects/felixai",
    isWorking: true,
  },
  {
    title: "Tambo Email",
    description:
      "A modern full-stack email platform built with Next.js that enables users to send transactional emails using Resend and manage email data securely with Supabase. Designed with a clean and responsive UI using Tailwind CSS.",
    image: "/projects/tamboemail.png",
    video: "",
    link: "https://github.com/KumarNirupam1/tambo-email",
    technologies: [
      {
        name: "Next.js",
        icon: <SiNextdotjs />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-600",
      },
      {
        name: "Resend",
        icon: <SiResend />,
        color: "text-black dark:text-white",
      },
      {
        name: "Supabase",
        icon: <SiSupabase />,
        color: "text-green-500",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
      },
    ],
    github: "https://github.com/KumarNirupam1/tambo-email",
    live: "",
    details: true,
    projectDetailsPageSlug: "/projects/tamboemail",
    isWorking: true,
  },
  {
    title: "ChaiTeam",
    description:
      "ChaiTeam is a collaborative web project built for Chaicode cohort to streamline team management,and knowledge sharing.",
    image: "/projects/chaiteam.png",
    video: "https://ik.imagekit.io/1gbvzfyglw/chaiteam.mp4",
    link: "https://chaiteam.in",
    technologies: [
      {
        name: "Vite",
        icon: <SiVite />,
        color: "text-purple-500",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-600",
      },
      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Postgresql",
        icon: <SiPostgresql />,
        color: "text-blue-500",
      },
      {
        name: "Node JS",
        icon: <SiNodedotjs />,
        color: "text-green-400",
      },
      {
        name: "Express JS",
        icon: <SiExpress />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
      },
    ],
    github: "https://github.com/KumarNirupam1/ChaiTeam",
    live: "https://chaiteam.in",
    details: true,
    projectDetailsPageSlug: "/projects/chaiteam",
    isWorking: true,
  },
  {
    title: "LeetSheet",
    description:
      "LeetSheet is a comprehensive platform designed to help you practice coding problems, track progress, and prepare for technical interviews with structured problem sheets.",
    image: "/projects/leetsheet.png",
    video: "https://ik.imagekit.io/3nhjdvgkk/LeetSheet.mp4",
    link: "https://leetsheet.in",
    technologies: [
      {
        name: "Vite",
        icon: <SiVite />,
        color: "text-purple-500",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-600",
      },
      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Postgresql",
        icon: <SiPostgresql />,
        color: "text-blue-500",
      },
      {
        name: "Node JS",
        icon: <SiNodedotjs />,
        color: "text-green-400",
      },
      {
        name: "Express JS",
        icon: <SiExpress />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
      },
    ],
    github: "https://github.com/KumarNirupam1/leetsheet",
    live: "https://leetsheet.in",
    details: true,
    projectDetailsPageSlug: "/projects/leetsheet",
    isWorking: true,
  },
  {
    title: "SwingUI",
    description:
      "A modern Tailwind CSS component library that helps you design sleek, responsive interfaces with ease and style to spare.",
    image: "/projects/swingui.png",
    video: "https://ik.imagekit.io/3nhjdvgkk/swingui.mp4",
    link: "https://swingui.com",
    technologies: [
      {
        name: "Vite",
        icon: <SiVite />,
        color: "text-purple-500",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-600",
      },
      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
      },
    ],
    github: "https://github.com/KumarNirupam1/SwingUI",
    live: "https://swingui.com",
    details: true,
    projectDetailsPageSlug: "/projects/swingui",
    isWorking: false,
  },
  {
    title: "CloudBox",
    description:
      "A Cloud Storage Web Application A secure, cloud storage solution that allows you to manage your files from anywhere",
    image: "/projects/cloudbox.png",
    video: "",
    link: "https://cloud-box-storage-one.vercel.app/",
    technologies: [
      {
        name: "Vite",
        icon: <SiVite />,
        color: "text-purple-500",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript />,
        color: "text-yellow-600",
      },
      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-400",
      },
      {
        name: "Vercel",
        icon: <SiVercel />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-400",
      },
      {
        name: "MongoDB",
        icon: <SiMongodb />,
        color: "text-green-500",
      },
      {
        name: "Node JS",
        icon: <SiNodedotjs />,
        color: "text-green-400",
      },
      {
        name: "Express JS",
        icon: <SiExpress />,
        color: "text-neutral-900 dark:text-neutral-100",
      },
    ],
    github: "https://github.com/KumarNirupam1/CloudBox",
    live: "https://cloud-box-storage-one.vercel.app/",
    details: true,
    projectDetailsPageSlug: "/projects/cloudbox",
    isWorking: true,
  },
];
