import { useState, useEffect, type ComponentType, type SVGProps } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  CheckIcon,
  ShieldIcon,
  MoonIcon,
  BoneIcon,
  CompassIcon,
  TrophyIcon,
  ArrowRightIcon,
} from "@/components/ui/Icon";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

type Task = {
  id: string;
  label: string;
  isComplete: boolean;
  actionPath?: string;
  actionLabel?: string;
};

type Quest = {
  id: string;
  title: string;
  description: string;
  Icon: IconType;
  reward: string;
  tasks: Task[];
};

const RANKS = [
  { min: 0, name: "Seedling" },
  { min: 25, name: "Sprout" },
  { min: 50, name: "Gardener" },
  { min: 80, name: "Herbalist" },
  { min: 100, name: "Master Curator" },
];

function buildQuests(): Quest[] {
  const viewed: string[] = JSON.parse(localStorage.getItem("vhg-viewed") || "[]");
  const herbarium: string[] = JSON.parse(localStorage.getItem("vhg-herbarium") || "[]");
  const quizHighscore = parseInt(localStorage.getItem("vhg-quiz-highscore") || "0", 10);
  const quizPerfect = localStorage.getItem("vhg-quiz-perfect") === "1";
  const ashwaNotes = localStorage.getItem("vhg-notes-ashwagandha") || "";

  return [
    {
      id: "curators-first-steps",
      title: "The Curator's First Steps",
      description: "Learn to move through the herbarium — read a specimen, compare traditions, and press your first plant to a shelf.",
      Icon: CompassIcon,
      reward: "Badge · Apprentice Curator",
      tasks: [
        {
          id: "view-tulsi",
          label: "Open Tulsi's specimen sheet",
          isComplete: viewed.includes("tulsi"),
          actionPath: "/plants/tulsi",
          actionLabel: "View Tulsi",
        },
        {
          id: "save-any",
          label: "Press any plant into your Herbarium",
          isComplete: herbarium.length > 0,
          actionPath: "/search",
          actionLabel: "Browse plants",
        },
        {
          id: "quiz-once",
          label: "Finish one round of the Herbology Quiz",
          isComplete: quizHighscore > 0,
          actionPath: "/learn/quiz",
          actionLabel: "Play Quiz",
        },
      ],
    },
    {
      id: "respiratory-shield",
      title: "The Respiratory Shield",
      description: "Study the foundational herbs AYUSH reaches for to clear congestion and strengthen the breath.",
      Icon: ShieldIcon,
      reward: "Badge · Breath-keeper",
      tasks: [
        {
          id: "view-tulsi-2",
          label: "Read Tulsi's respiratory profile",
          isComplete: viewed.includes("tulsi"),
          actionPath: "/plants/tulsi",
          actionLabel: "View Tulsi",
        },
        {
          id: "view-amla",
          label: "Read Amla's vitamin-C rich profile",
          isComplete: viewed.includes("amla"),
          actionPath: "/plants/amla",
          actionLabel: "View Amla",
        },
        {
          id: "quiz-pass",
          label: "Score at least 6 correct in one quiz",
          isComplete: quizHighscore >= 6,
          actionPath: "/learn/quiz",
          actionLabel: "Play Quiz",
        },
      ],
    },
    {
      id: "somatic-restoration",
      title: "Somatic Restoration Trail",
      description: "Explore the adaptogens and cognitive herbs that calm the mind and rebuild depleted reserves.",
      Icon: MoonIcon,
      reward: "Badge · Still-mind",
      tasks: [
        {
          id: "save-ashwa",
          label: "Add Ashwagandha to your Herbarium shelf",
          isComplete: herbarium.includes("ashwagandha"),
          actionPath: "/plants/ashwagandha",
          actionLabel: "Save Ashwagandha",
        },
        {
          id: "notes-ashwa",
          label: "Write a study note on Ashwagandha",
          isComplete: ashwaNotes.trim().length > 0,
          actionPath: "/plants/ashwagandha",
          actionLabel: "Write notes",
        },
        {
          id: "view-brahmi",
          label: "Read Brahmi's memory-support profile",
          isComplete: viewed.includes("brahmi"),
          actionPath: "/plants/brahmi",
          actionLabel: "View Brahmi",
        },
      ],
    },
    {
      id: "joint-study",
      title: "Joint & Mobility Study",
      description: "Master the resins and dilutions traditionally used for inflammatory joint pain across systems.",
      Icon: BoneIcon,
      reward: "Badge · Steady-joint",
      tasks: [
        {
          id: "view-shallaki",
          label: "Read Shallaki's joint-mobility profile",
          isComplete: viewed.includes("shallaki"),
          actionPath: "/plants/shallaki",
          actionLabel: "View Shallaki",
        },
        {
          id: "view-arnica",
          label: "Read Arnica's trauma-recovery profile",
          isComplete: viewed.includes("arnica"),
          actionPath: "/plants/arnica",
          actionLabel: "View Arnica",
        },
        {
          id: "perfect-quiz",
          label: "Earn a perfect score in the Herbology Quiz",
          isComplete: quizPerfect,
          actionPath: "/learn/quiz",
          actionLabel: "Try Quiz",
        },
      ],
    },
  ];
}

export function QuestsPage() {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setQuests(buildQuests());
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener("storage", handleUpdate);
    window.addEventListener("vhg:quest-update", handleUpdate);
    window.addEventListener("vhg:herbarium-change", handleUpdate);
    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("vhg:quest-update", handleUpdate);
      window.removeEventListener("vhg:herbarium-change", handleUpdate);
    };
  }, [tick]);

  const allTasks = quests.flatMap((q) => q.tasks);
  const doneTasks = allTasks.filter((t) => t.isComplete).length;
  const overallPct = allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0;
  const rank = [...RANKS].reverse().find((r) => overallPct >= r.min)!;
  const questsDone = quests.filter((q) => q.tasks.every((t) => t.isComplete)).length;

  const handleReset = () => {
    if (!window.confirm("Reset all learning-quest progress and study history?")) return;
    localStorage.removeItem("vhg-viewed");
    localStorage.removeItem("vhg-herbarium");
    localStorage.removeItem("vhg-quiz-highscore");
    localStorage.removeItem("vhg-quiz-perfect");
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key && key.startsWith("vhg-notes-")) localStorage.removeItem(key);
    }
    setTick((t) => t + 1);
    window.dispatchEvent(new CustomEvent("vhg:herbarium-change"));
  };

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Guided exploration"
        title="Learning Quests"
        description="Themed trails that walk you through the collection — trace remedies across systems, take study notes, and master the trivia."
      />

      {/* ---- overall progress banner ---- */}
      <section className="quest-banner">
        <div className="quest-banner-rank">
          <span className="quest-rank-ico">
            <TrophyIcon width={26} height={26} />
          </span>
          <div>
            <p className="eyebrow">Curator rank</p>
            <h2>{rank.name}</h2>
          </div>
        </div>
        <div className="quest-banner-meter">
          <div className="quest-banner-row">
            <span>{doneTasks} of {allTasks.length} tasks · {questsDone}/{quests.length} quests complete</span>
            <span className="quest-banner-pct">{overallPct}%</span>
          </div>
          <div className="quest-meter">
            <div className="quest-meter-fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>
        <button className="quest-reset" onClick={handleReset}>
          Reset progress
        </button>
      </section>

      {/* ---- quest cards ---- */}
      <div className="quest-grid">
        {quests.map((quest) => {
          const done = quest.tasks.filter((t) => t.isComplete).length;
          const complete = done === quest.tasks.length;
          const Icon = quest.Icon;
          return (
            <section key={quest.id} className={`quest-card ${complete ? "is-complete" : ""}`}>
              <header className="quest-card-head">
                <span className="quest-card-ico">
                  <Icon width={22} height={22} />
                </span>
                <div className="quest-card-title">
                  <h3>{quest.title}</h3>
                  <p>{quest.description}</p>
                </div>
                {complete && (
                  <span className="quest-done-tag">
                    <CheckIcon width={13} height={13} /> Complete
                  </span>
                )}
              </header>

              <div className="quest-card-meter">
                <div className="quest-meter">
                  <div className="quest-meter-fill" style={{ width: `${(done / quest.tasks.length) * 100}%` }} />
                </div>
                <span>{done}/{quest.tasks.length}</span>
              </div>

              <ul className="quest-tasks">
                {quest.tasks.map((task) => (
                  <li key={task.id} className={task.isComplete ? "done" : ""}>
                    <span className={task.isComplete ? "check-ring done" : "check-ring"} aria-hidden="true">
                      <CheckIcon width={13} height={13} />
                    </span>
                    <span className="quest-task-label">{task.label}</span>
                    {!task.isComplete && task.actionPath && (
                      <Link className="quest-task-go" to={task.actionPath}>
                        {task.actionLabel}
                        <ArrowRightIcon width={13} height={13} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <footer className="quest-card-foot">
                <span className={`quest-reward ${complete ? "earned" : ""}`}>
                  {complete ? "Earned · " : "Reward · "}
                  {quest.reward}
                </span>
              </footer>
            </section>
          );
        })}
      </div>
    </div>
  );
}
