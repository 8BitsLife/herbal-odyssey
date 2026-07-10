import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  TrophyIcon,
  FlameIcon,
  CheckIcon,
  CloseIcon,
  RestartIcon,
  LightbulbIcon,
  TargetIcon,
} from "@/components/ui/Icon";

type Category = "Botany" | "Preparation" | "Cross-system" | "Safety" | "Concepts" | "Ailments";
type Difficulty = "Easy" | "Medium" | "Hard";

type Question = {
  category: Category;
  difficulty: Difficulty;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
};

const QUESTIONS: Question[] = [
  {
    category: "Botany",
    difficulty: "Easy",
    text: "Which herb carries the botanical name Withania somnifera?",
    options: ["Tulsi", "Ashwagandha", "Brahmi", "Neem"],
    answer: 1,
    explanation:
      "Ashwagandha is Withania somnifera — a premier adaptogenic root whose species name 'somnifera' means 'sleep-inducing'.",
  },
  {
    category: "Botany",
    difficulty: "Easy",
    text: "Ocimum tenuiflorum, revered as 'holy basil', is better known as which sacred herb?",
    options: ["Amla", "Tulsi", "Giloy", "Vacha"],
    answer: 1,
    explanation:
      "Tulsi (Ocimum tenuiflorum) is grown in courtyards across India and used for respiratory support and daily immunity.",
  },
  {
    category: "Cross-system",
    difficulty: "Medium",
    text: "Which two systems both list Neem as a foundational bitter for blood purification and skin health?",
    options: ["Ayurveda & Unani", "Siddha only", "Homeopathy only", "Yoga & Naturopathy"],
    answer: 0,
    explanation:
      "Ayurveda treats Neem as a Pitta-cooling blood cleanser, while Unani uses it to correct the blood humor — a rare cross-system agreement.",
  },
  {
    category: "Preparation",
    difficulty: "Medium",
    text: "Brahmi is famously cooked into a medicated ghee (Brahmi Ghrita). What does this target?",
    options: ["Digestive fire", "Memory, focus & brain fog", "Muscle recovery", "Bruise care"],
    answer: 1,
    explanation:
      "Brahmi is a Medhya Rasayana (cognitive rejuvenator). Cooked into ghee, its fat-soluble compounds nourish the mind and support recall.",
  },
  {
    category: "Concepts",
    difficulty: "Medium",
    text: "In Ayurveda, the term 'Rasayana' most closely refers to which class of remedy?",
    options: ["Purgatives", "Rejuvenatives that restore vitality", "Topical pastes", "Fever-breakers"],
    answer: 1,
    explanation:
      "Rasayana therapy aims at rejuvenation and longevity — nourishing tissues and restoring vitality rather than treating one symptom.",
  },
  {
    category: "Cross-system",
    difficulty: "Hard",
    text: "Arnica montana, a mountain daisy, is a cornerstone remedy in which therapeutic system?",
    options: ["Yoga", "Unani", "Siddha", "Homeopathy"],
    answer: 3,
    explanation:
      "Arnica is highly potentised in Homeopathic dilutions and reached for after bruises, muscle aches, and post-traumatic soreness.",
  },
  {
    category: "Ailments",
    difficulty: "Medium",
    text: "Shallaki (Boswellia serrata) resin is most classically indicated for which complaint?",
    options: ["Stress & fatigue", "Joint pain & stiffness", "Dry cough", "Dental care"],
    answer: 1,
    explanation:
      "Boswellic acids in Shallaki resin are used across Ayurveda and Siddha to ease joint stiffness and inflammatory Vata conditions.",
  },
  {
    category: "Botany",
    difficulty: "Easy",
    text: "Amla (Phyllanthus emblica) is prized as one of nature's richest sources of which nutrient?",
    options: ["Vitamin C", "Vitamin D", "Iron", "Calcium"],
    answer: 0,
    explanation:
      "Amla is exceptionally high in heat-stable vitamin C, which is why it anchors the classic rejuvenating tonic Chyawanprash.",
  },
  {
    category: "Safety",
    difficulty: "Hard",
    text: "Which everyday caution is most appropriate for Aloe vera's yellow leaf latex (not the clear gel)?",
    options: [
      "It is a strong stimulant laxative — avoid in pregnancy",
      "It must be boiled for 3 hours",
      "It should be inhaled as steam",
      "It replaces daily water intake",
    ],
    answer: 0,
    explanation:
      "The bitter latex just under the rind contains anthraquinones — a harsh laxative best avoided in pregnancy. The inner gel is what's used topically.",
  },
  {
    category: "Preparation",
    difficulty: "Easy",
    text: "Turmeric (Curcuma longa) with warm milk — 'golden milk' — is traditionally taken to support what?",
    options: ["Night vision", "Soothing inflammation & recovery", "Hair colour", "Appetite loss only"],
    answer: 1,
    explanation:
      "Curcumin, turmeric's active pigment, is taken in warm milk as a time-honoured anti-inflammatory and recovery drink.",
  },
];

const TITLES: { min: number; title: string; note: string }[] = [
  { min: 100, title: "Master of AYUSH Herbology", note: "A perfect run — the materia medica bows to you." },
  { min: 80, title: "Vaidya-in-training", note: "Sharp recall across systems and preparations." },
  { min: 50, title: "Herbal Explorer", note: "A solid grounding — a few leaves left to press." },
  { min: 0, title: "Botanical Novice", note: "Every curator starts here. Walk the garden again." },
];

const difficultyClass: Record<Difficulty, string> = {
  Easy: "q-diff-easy",
  Medium: "q-diff-med",
  Hard: "q-diff-hard",
};

type Stage = "intro" | "playing" | "done";

export function QuizPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [history, setHistory] = useState<boolean[]>([]);

  const best = useMemo(
    () => parseInt(localStorage.getItem("vhg-quiz-highscore") || "0", 10),
    [stage],
  );

  const total = QUESTIONS.length;
  const question = QUESTIONS[qIndex];
  const pct = Math.round((score / total) * 100);

  const start = () => {
    setStage("playing");
    setQIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
  };

  const submit = () => {
    if (selected === null || answered) return;
    setAnswered(true);
    const correct = selected === question.answer;
    setHistory((h) => [...h, correct]);
    if (correct) {
      setScore((s) => s + 1);
      setStreak((st) => {
        const n = st + 1;
        setBestStreak((b) => Math.max(b, n));
        return n;
      });
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    if (qIndex < total - 1) {
      setQIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      return;
    }
    // finalize
    const finalPct = Math.round((score / total) * 100);
    const prevBest = parseInt(localStorage.getItem("vhg-quiz-highscore") || "0", 10);
    localStorage.setItem("vhg-quiz-highscore", Math.max(prevBest, score).toString());
    localStorage.setItem("vhg-quiz-total", total.toString());
    if (finalPct === 100) localStorage.setItem("vhg-quiz-perfect", "1");
    window.dispatchEvent(new CustomEvent("vhg:quest-update"));
    setStage("done");
  };

  const award = TITLES.find((t) => pct >= t.min)!;

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Gamified learning · trivia"
        title="AYUSH Herbology Quiz"
        description="Ten questions across botany, preparations, safety, and how five systems read the same remedy. Build a streak, earn a title."
      />

      <div className="quiz-wrap">
        {/* ---------------- INTRO ---------------- */}
        {stage === "intro" && (
          <section className="quiz-intro">
            <div className="quiz-intro-main">
              <p className="eyebrow">Before you begin</p>
              <h2>Ten questions. One curator's title to earn.</h2>
              <p className="supporting-copy">
                Each question tells you the topic and difficulty. Answer, read the note that
                follows, and keep your streak alive. Nothing is timed — accuracy is what counts.
              </p>
              <div className="quiz-cat-legend">
                {(["Botany", "Preparation", "Cross-system", "Safety", "Concepts"] as Category[]).map(
                  (c) => (
                    <span key={c} className="quiz-cat-chip">{c}</span>
                  ),
                )}
              </div>
              <button className="button quiz-start" onClick={start}>
                <TargetIcon width={18} height={18} /> Begin the quiz
              </button>
            </div>
            <aside className="quiz-intro-side">
              <div className="quiz-stat">
                <span className="quiz-stat-n">{total}</span>
                <span className="quiz-stat-l">Questions</span>
              </div>
              <div className="quiz-stat">
                <span className="quiz-stat-n">5</span>
                <span className="quiz-stat-l">Topics</span>
              </div>
              <div className="quiz-stat">
                <span className="quiz-stat-n">{best}<small>/{total}</small></span>
                <span className="quiz-stat-l">Your best</span>
              </div>
            </aside>
          </section>
        )}

        {/* ---------------- PLAYING ---------------- */}
        {stage === "playing" && (
          <section className="quiz-card">
            <header className="quiz-card-top">
              <div className="quiz-progress-dots" aria-hidden="true">
                {QUESTIONS.map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < history.length
                        ? history[i]
                          ? "qd qd-ok"
                          : "qd qd-no"
                        : i === qIndex
                          ? "qd qd-now"
                          : "qd"
                    }
                  />
                ))}
              </div>
              <div className="quiz-meta">
                <span className={`quiz-diff ${difficultyClass[question.difficulty]}`}>
                  {question.difficulty}
                </span>
                {streak >= 2 && (
                  <span className="quiz-streak">
                    <FlameIcon width={14} height={14} /> {streak} streak
                  </span>
                )}
                <span className="quiz-score">
                  Score <strong>{score}</strong>
                </span>
              </div>
            </header>

            <p className="quiz-cat-tag">{question.category}</p>
            <h3 className="quiz-question">{question.text}</h3>

            <div className="quiz-options">
              {question.options.map((opt, idx) => {
                const isPicked = selected === idx;
                const isCorrect = idx === question.answer;
                let cls = "quiz-option";
                if (!answered && isPicked) cls += " picked";
                if (answered && isCorrect) cls += " correct";
                if (answered && isPicked && !isCorrect) cls += " wrong";
                return (
                  <button
                    key={opt}
                    className={cls}
                    onClick={() => !answered && setSelected(idx)}
                    disabled={answered}
                  >
                    <span className="quiz-option-key">{String.fromCharCode(65 + idx)}</span>
                    <span className="quiz-option-text">{opt}</span>
                    {answered && isCorrect && <CheckIcon width={18} height={18} className="quiz-option-mark" />}
                    {answered && isPicked && !isCorrect && (
                      <CloseIcon width={18} height={18} className="quiz-option-mark" />
                    )}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                className={`quiz-explain ${selected === question.answer ? "is-right" : "is-wrong"}`}
              >
                <span className="quiz-explain-ico">
                  <LightbulbIcon width={18} height={18} />
                </span>
                <div>
                  <strong>
                    {selected === question.answer ? "Correct" : "Not quite"}
                  </strong>
                  <p>{question.explanation}</p>
                </div>
              </div>
            )}

            <footer className="quiz-card-foot">
              <span className="quiz-count">
                Question {qIndex + 1} of {total}
              </span>
              {!answered ? (
                <button className="button" onClick={submit} disabled={selected === null}>
                  Check answer
                </button>
              ) : (
                <button className="button" onClick={next}>
                  {qIndex < total - 1 ? "Next question" : "See results"}
                </button>
              )}
            </footer>
          </section>
        )}

        {/* ---------------- DONE ---------------- */}
        {stage === "done" && (
          <section className="quiz-result">
            <div className="quiz-result-head">
              <div
                className="quiz-ring"
                style={{ "--p": `${pct}` } as React.CSSProperties}
              >
                <span>
                  <strong>{score}</strong>
                  <small>/ {total}</small>
                </span>
              </div>
              <div>
                <p className="eyebrow">Title awarded</p>
                <h2 className="quiz-title-award">
                  <TrophyIcon width={22} height={22} /> {award.title}
                </h2>
                <p className="supporting-copy">{award.note}</p>
                <div className="quiz-result-stats">
                  <span><strong>{pct}%</strong> accuracy</span>
                  <span><FlameIcon width={14} height={14} /> best streak {bestStreak}</span>
                  {score >= best && <span className="quiz-new-best">New personal best</span>}
                </div>
              </div>
            </div>

            <div className="quiz-review">
              {QUESTIONS.map((q, i) => (
                <div key={i} className={`quiz-review-row ${history[i] ? "ok" : "no"}`}>
                  <span className="qr-mark">
                    {history[i] ? <CheckIcon width={14} height={14} /> : <CloseIcon width={14} height={14} />}
                  </span>
                  <span className="qr-text">{q.text}</span>
                  <span className="qr-ans">{q.options[q.answer]}</span>
                </div>
              ))}
            </div>

            <div className="quiz-result-actions">
              <button className="button" onClick={start}>
                <RestartIcon width={17} height={17} /> Play again
              </button>
              <Link className="button-secondary" to="/learn/quests">
                View Learning Quests
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
