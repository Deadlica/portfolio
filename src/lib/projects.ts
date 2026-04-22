export type Project = {
  slug: string;
  title: string;
  blurb?: string;
  description: string;
  tech: string[];
  media?: { type: "image" | "video"; src: string };
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "meep-cuda",
    title: "Meep — CUDA Acceleration (Master's Thesis)",
    blurb: "Accelerated the hot path of an FDTD electromagnetics simulator with CUDA.",
    description:
      "Master's thesis project. Meep is an open-source finite-difference time-domain (FDTD) library for electromagnetic simulations. I profiled the codebase, identified the most frequently called core function, and ported it to CUDA — delivering significant speedups on real simulation workloads while keeping the existing CPU path intact.",
    tech: ["C++", "CUDA", "FDTD"],
    github: "https://github.com/Deadlica/meep",
  },
  {
    slug: "raytracer-cuda",
    title: "Raytracer — CPU vs GPU",
    blurb: "A raytracer written twice: once on the CPU, once in CUDA.",
    description:
      "Two implementations of the same raytracer — a baseline C++ CPU version and a CUDA GPU version — benchmarked against each other on scenes of increasing complexity. Comes with Doxygen-generated docs.",
    tech: ["C++", "CUDA"],
    github: "https://github.com/Deadlica/DD2360/tree/main/Project",
  },
  {
    slug: "active-matter",
    title: "Active Matter Simulation",
    blurb: "Parallelized Vicsek-model flocking simulation.",
    description:
      "A simulation of flocking behavior using the Vicsek model, parallelized with OpenMP and MPI. Benchmarks performance scaling across thread counts and compares the two parallel models against a serial baseline.",
    tech: ["C++", "OpenMP", "MPI"],
    github: "https://github.com/Deadlica/DD2356/tree/main/Project",
  },
  {
    slug: "navier-stokes",
    title: "Navier-Stokes Spectral Solver",
    blurb: "Optimizing a fluid simulation across four backends.",
    description:
      "A spectral-method Navier-Stokes fluid solver in Python, rewritten in four optimized variants: algorithmic, Cython, CuPy, and PyTorch. Each backend is benchmarked and unit-tested, with coverage tracking via Codecov.",
    tech: ["Python", "Cython", "CuPy", "PyTorch"],
    github: "https://github.com/Deadlica/DD2358/tree/main/Project",
  },
  {
    slug: "algorithm-visualizer",
    title: "Algorithm Visualizer",
    blurb: "Interactive visualizations of classic algorithms.",
    description:
      "A browser-based tool for visualizing sorting, pathfinding, and graph algorithms step by step, with configurable speed and input size.",
    tech: ["TypeScript", "React"],
    github: "https://github.com/Deadlica/algorithm-visualizer",
  },
  {
    slug: "antons-skafferi",
    title: "Antons Skafferi",
    blurb: "Full-stack restaurant management app.",
    description:
      "A restaurant management system with a Java front-end and a separate database backend. Handles menu, staff, and order management. The backend also connects to companion smartphone apps used by waiter and chef staff.",
    tech: ["Java", "JavaScript", "SQL", "Jakarta EE", "HTML"],
    github: "https://github.com/Deadlica/antons-skafferi",
    demo: "https://antonsskafferi.samflix.app",
  },
  {
    slug: "continuous-integration",
    title: "Continuous Integration",
    blurb: "Minimal CI pipeline with its own docs site.",
    description:
      "A self-contained CI runner that, on each GitHub commit hook, downloads the source for the latest commit, attempts to build it, publishes the build logs on a webpage, and updates the GitHub Action status based on the result.",
    tech: ["Java", "Spring Boot"],
    github: "https://github.com/Deadlica/continuous-integration",
    demo: "https://deadlica.github.io/continuous-integration/",
  },
  {
    slug: "fractals-cuda",
    title: "Fractals in CUDA",
    blurb: "Real-time Mandelbrot and Julia set renderer on the GPU.",
    description:
      "Interactive fractal explorer. All fractal computation runs on the GPU via CUDA.",
    tech: ["C++", "CUDA"],
    github: "https://github.com/Deadlica/fractals-cuda",
  },
  {
    slug: "ascii-video",
    title: "ASCII Video Player",
    blurb: "MP4 → ASCII in the terminal, with synchronized audio.",
    description:
      "A terminal-based video player that converts each frame of an MP4 into ASCII art and streams it at the source framerate with synchronized audio. Uses a 16-core parallel pipeline to pre-render frames into a .txt cache so playback is perfectly smooth.",
    tech: ["C++", "OpenCV", "SFML"],
    github: "https://github.com/Deadlica/ascii-video",
  },
  {
    slug: "maze-generator",
    title: "Maze Generator",
    blurb: "Procedurally generated mazes with an interactive solve mode.",
    description:
      "Generates random solvable mazes using DFS and BFS, with an interactive mode where the user can solve the maze themselves.",
    tech: ["C++"],
    github: "https://github.com/Deadlica/maze-generator",
  },
  {
    slug: "asteroids",
    title: "Asteroids",
    blurb: "Browser clone of the arcade classic.",
    description:
      "An Asteroids clone built in C++ using SFML for rendering and graphics. Also comes with a boss gamemode.",
    tech: ["C++", "SFML"],
    github: "https://github.com/Deadlica/Asteroids",
  },
  {
    slug: "weather-app",
    title: "Weather App",
    blurb: "Android weather app.",
    description:
      "An Android weather app in Java that fetches forecasts from a public API and displays them with a minimal UI.",
    tech: ["Java", "Android"],
    github: "https://github.com/Deadlica/weather-app",
  },
  {
    slug: "typeracer-site",
    title: "Typeracer Site",
    blurb: "Multi-page PHP site with login and typing game.",
    description:
      "A PHP/MySQL social site built from scratch, with user signup/login, profiles, a videos section, and a typing-speed minigame.",
    tech: ["PHP", "JavaScript", "HTML", "MySQL"],
    github: "https://github.com/Deadlica/DT100G/tree/main/project",
  },
];
