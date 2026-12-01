import { useState, type ReactNode } from "react";

const DomainIcons: Record<string, ReactNode> = {
  "AI/ML and Computer Vision": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  "Generative AI": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2" />
      <path d="M15 20v2" />
      <path d="M2 15h2" />
      <path d="M2 9h2" />
      <path d="M20 15h2" />
      <path d="M20 9h2" />
      <path d="M9 2v2" />
      <path d="M9 20v2" />
    </svg>
  ),
  "Backend and Cloud": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  ),
  "Game and Embedded": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] shrink-0"
      aria-hidden="true"
    >
      <line x1="6" x2="10" y1="11" y2="11" />
      <line x1="8" x2="8" y1="9" y2="13" />
      <line x1="15" x2="15.01" y1="12" y2="12" />
      <line x1="18" x2="18.01" y1="10" y2="10" />
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
    </svg>
  ),
};

const DOMAINS: { title: string; items: string[] }[] = [
  {
    title: "AI/ML and Computer Vision",
    items: [
      "YOLO11s, PyTorch, and OpenCV pipelines for side-scan sonar debris detection and facial recognition",
      "Predictive modeling and pharmaceutical sales forecasting workflows in Python",
      "Non-Local Means denoising, confidence filtering, custom NER, and false-positive analysis",
    ],
  },
  {
    title: "Generative AI",
    items: [
      "LLM integration with Gemini, Gemma, and Groq Llama 3.3 using prompt and context engineering",
      "Retrieval-augmented generation (RAG) grounded in verified datasets (O*NET, Coursera)",
      "Agentic workflows explored with Google Cloud ADK, Vertex AI, and Model Context Protocol (MCP)",
    ],
  },
  {
    title: "Backend and Cloud",
    items: [
      "FastAPI and RESTful APIs containerized with Docker, paired with React and PySide6 interfaces",
      "Relational and cloud data stores: PostgreSQL, MySQL, SQLite, AlloyDB, and Firebase Firestore",
      "Google Cloud Platform workflows across BigQuery, Cloud Run, and AlloyDB",
    ],
  },
  {
    title: "Game and Embedded",
    items: [
      "Unity and C# RPG mechanics with an embedded Python syntax validation terminal",
      "Arduino Uno with RC522 RFID/NFC authentication paired with OpenCV face recognition",
      "OBD-II sensor telemetry and predictive maintenance workflows for edge automotive systems",
    ],
  },
];

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(DOMAINS[0].title);

  const toggleItem = (title: string) => {
    setOpenItem((prev) => (prev === title ? null : title));
  };

  return (
    <div className="text-left">
      <h2 className="text-[var(--white)] text-3xl md:text-4xl font-medium mb-6">
        What I do?
      </h2>
      <ul className="space-y-3">
        {DOMAINS.map((domain) => {
          const isOpen = openItem === domain.title;
          return (
            <li key={domain.title} className="w-full">
              <div className="w-full bg-[var(--surface)] rounded-xl border border-[var(--hairline)] overflow-hidden transition-colors duration-150 hover:border-[var(--hairline-strong)]">
                <button
                  type="button"
                  onClick={() => toggleItem(domain.title)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-[var(--surface-raised)] transition-colors duration-150"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {DomainIcons[domain.title]}
                    <span className="truncate text-[var(--white)] text-base font-medium">
                      {domain.title}
                    </span>
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`text-[var(--white-icon)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--white)]" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-[var(--hairline)]">
                    <ul className="space-y-2 text-[var(--text-secondary)] text-sm leading-relaxed">
                      {domain.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 w-1 h-1 rounded-full bg-[var(--sec)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SkillsList;
