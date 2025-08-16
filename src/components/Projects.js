import "./Projects.css";

function Projects() {
  const projects = [
    {
      name: "Song Playlist",
      language: "C#",
      date: "July 2025",
      skills: "C#, Data Structures",
      image: "[INSERT IMAGE HERE]",
      description:
        "Developed a playlist console application in C#, implementing three different versions using distinct data structures.",
      url: "https://github.com/febarnett3/program-playlist-data-structures",
    },
    {
      name: "Family Tree Builder",
      language: "C#",
      date: "July 2025",
      skills: "Recursive DFS, BFS, Asynchronous Tasks, Thread Safety",
      image: "[INSERT IMAGE HERE]",
      description:
        "C# application that constructs a family tree from JSON data retrieved from a server using asynchronous Tasks. Implements Depth-First and Breadth-First Search algorithms.",
      url: "https://github.com/febarnett3/cse351/blob/master/lesson_14/prove/assignment14/Assignment14/Solve.cs",
    },
    {
      name: "Weather Data Retriever",
      language: "Python",
      date: "May 2025",
      skills: "Python, Threading, Queues, Semaphores",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based multithreaded weather data analyzer that retrieves weather information from a server, processes multiple city files concurrently, and calculates sums and averages for each dataset.",
      url: "https://github.com/febarnett3/cse351/blob/master/lesson_04/prove/assignment04.py",
    },
    {
      name: "ATM Processor",
      language: "Python",
      date: "May 2025",
      skills: "Python, Threading",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based multithreaded transaction processor that reads multiple ATM transaction files simultaneously, calculates totals, and demonstrates concurrency using threaded classes and functions.",
      url: "https://github.com/febarnett3/cse351/blob/master/lesson_02/prove/assignment02.py",
    },
    {
      name: "Goal Tracker",
      language: "C#",
      date: "June 2023",
      skills: "C#, OOP",
      image: "[INSERT IMAGE HERE]",
      description:
        "A command-line goal tracker with customizable goal types, a points-based progress system, and save/load functionality for persistent tracking.",
      url: "https://github.com/febarnett3/cse210/tree/main/prove/Develop05",
    },
    {
      name: "Meditation Program",
      language: "C#",
      date: "June 2023",
      skills: "C#, OOP",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based mindfulness tool featuring guided breathing exercises with ASCII animations and thought-provoking reflection prompts to encourage relaxation and self-awareness.",
      url: "https://github.com/febarnett3/cse210/tree/main/prove/Develop04",
    },
    {
      name: "Journal",
      language: "C#",
      date: "May 2023",
      skills: "C#, OOP",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based journaling application that prompts users with thought-provoking questions, records entries with date and time, and allows saving and loading for ongoing reflection.",
      url: "https://github.com/febarnett3/cse210/tree/main/prove/Develop02",
    },
    {
      name: "Verse Memorizer",
      language: "C#",
      date: "May 2023",
      skills: "C#, OOP",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based scripture memorization tool that stores multiple verses, presents them randomly to the user, and gradually removes words to aid memorization.",
      url: "https://github.com/febarnett3/cse210/tree/main/prove/Develop03",
    },
    {
      name: "Sentence Generator",
      language: "Python",
      date: "Feb 2023",
      skills: "Python, Functions",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based random sentence generator that constructs sentences by combining randomly selected parts of speech stored in the program.",
      url: "https://github.com/febarnett3/cse111/blob/master/prove/sentences.py",
    },
    {
      name: "Immortal Jellyfish Website",
      language: "HTML, CSS",
      date: "Jan 2023",
      skills: "HTML, CSS, WebDev",
      image: "[INSERT IMAGE HERE]",
      description:
        "Informational website presenting facts and insights about the immortal jellyfish in a simple, user-friendly format.",
      url: "https://github.com/febarnett3/wdd130/tree/master/personal_site",
    },
    {
      name: "Hangman",
      language: "Python",
      date: "Dec 2022",
      skills: "Python, Functions",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based Hangman game where players guess a randomly selected word, with ASCII graphics visualizing progress and incorrect guesses.",
      url: "https://github.com/febarnett3/cse110/blob/master/prove_assignments/hangMan.py",
    },
    {
      name: "Wordle",
      language: "Python",
      date: "Nov 2022",
      skills: "Python, Functions",
      image: "[INSERT IMAGE HERE]",
      description:
        "Console-based Wordle game where players guess a randomly selected 5-letter word, receiving hints about correct letters and their positions to help them solve it.",
      url: "https://github.com/febarnett3/cse110/blob/master/prove_assignments/07_prove_assignment.py",
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="card-inner">
              <div className="card-front">
                <h3>{project.name}</h3>
                <p>{project.language}</p>
                <p>{project.date}</p>
              </div>
              <div className="card-back">
                <strong>{project.skills}</strong>
                <p>{project.description}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
