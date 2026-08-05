import React, { useState } from 'react';
import {
  Trophy,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Plus,
  RotateCcw,
  Target,
  Gift,
  Zap,
  Check,
  ChevronRight,
  Flame,
  Award
} from 'lucide-react';
import { triggerPartyConfetti } from '../utils/audio';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface BucketGoal {
  id: string;
  title: string;
  category: 'Travel' | 'Skill' | 'Fun' | 'Life';
  completed: boolean;
  cheers: number;
}

const defaultQuizQuestions: QuizQuestion[] = [
  {
    id: 'q-1',
    question: "What is Aldib's ultimate comfort music artist?",
    options: ['SZA', 'Frank Ocean', 'Kendrick Lamar', 'The Weeknd'],
    correctAnswer: 0,
    explanation: "SZA is top tier! 'Snooze' and 'Kill Bill' are on heavy repeat."
  },
  {
    id: 'q-2',
    question: "How does Aldib prefer to spend a perfect Saturday afternoon?",
    options: ['Scenic road trip with good tunes', 'Gaming marathon with pizza', 'Coffee tasting in the city', 'Napping for 5 hours straight'],
    correctAnswer: 0,
    explanation: "A scenic road trip with friends and a fire playlist is his absolute favorite!"
  },
  {
    id: 'q-3',
    question: "Which milestone age is Aldib officially celebrating?",
    options: ['18', '19', '20', '21'],
    correctAnswer: 2,
    explanation: "Welcome to the roaring 20s! Chapter 20 begins today."
  },
  {
    id: 'q-4',
    question: "What is Aldib's unofficial go-to midnight snack?",
    options: ['Late night pizza', 'Spicy ramen', 'Ice cream tub', 'French fries'],
    correctAnswer: 0,
    explanation: "Late night pizza slices always hit the spot!"
  },
  {
    id: 'q-5',
    question: "What super power would Aldib choose for a day?",
    options: ['Instant Teleportation to anywhere', 'Mind reading', 'Invisibility', 'Time travel'],
    correctAnswer: 0,
    explanation: "Teleportation = instant beach trips and spontaneous worldwide food tours!"
  }
];

const defaultBucketList: BucketGoal[] = [
  { id: 'b-1', title: 'Front row seats at a live SZA concert', category: 'Fun', completed: false, cheers: 12 },
  { id: 'b-2', title: 'Cross-country road trip with the best friends', category: 'Travel', completed: true, cheers: 24 },
  { id: 'b-3', title: 'Master making the perfect morning espresso latte art', category: 'Skill', completed: false, cheers: 8 },
  { id: 'b-4', title: 'Host the ultimate 20th birthday celebration night', category: 'Life', completed: true, cheers: 31 }
];

const birthdayFortunes = [
  "🔮 Chapter 20 brings unexpected epic adventures, brilliant creative breakthroughs, and non-stop laughter!",
  "✨ This year will be filled with spontaneous road trips, golden hour sunsets, and unbreakable friendships.",
  "🚀 Success, good vibes, and high energy are heading your way at record speed!",
  "🎉 You will discover new passions, conquer major goals, and create memories that last a lifetime.",
  "🌟 A surprise trip and amazing music moments are written in your stars this year!"
];

interface BirthdayQuizProps {
  friendName: string;
}

export const BirthdayQuiz: React.FC<BirthdayQuizProps> = ({ friendName }) => {
  // Quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>(defaultQuizQuestions);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // New question form modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '']);
  const [newCorrectIdx, setNewCorrectIdx] = useState(0);
  const [newExplanation, setNewExplanation] = useState('');

  // Bucket list state
  const [bucketList, setBucketList] = useState<BucketGoal[]>(defaultBucketList);
  const [newGoalText, setNewGoalText] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<'Travel' | 'Skill' | 'Fun' | 'Life'>('Travel');

  // Fortune wheel
  const [activeFortune, setActiveFortune] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // Active tab in section
  const [activeTab, setActiveTab] = useState<'quiz' | 'bucket' | 'fortune'>('quiz');

  // Answer handler
  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === questions[currentQIndex].correctAnswer) {
      setScore((prev) => prev + 1);
      triggerPartyConfetti();
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      triggerPartyConfetti();
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  // Add custom question
  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim() || newOptions.some((o) => !o.trim())) return;

    const created: QuizQuestion = {
      id: `custom-q-${Date.now()}`,
      question: newQuestionText.trim(),
      options: newOptions.map((o) => o.trim()),
      correctAnswer: newCorrectIdx,
      explanation: newExplanation.trim() || "Great job answering this custom trivia question!"
    };

    setQuestions([...questions, created]);
    setShowAddModal(false);
    setNewQuestionText('');
    setNewOptions(['', '', '', '']);
    setNewExplanation('');
  };

  // Bucket list handlers
  const handleToggleGoal = (id: string) => {
    setBucketList(
      bucketList.map((b) => (b.id === id ? { ...b, completed: !b.completed } : b))
    );
  };

  const handleCheerGoal = (id: string) => {
    setBucketList(
      bucketList.map((b) => (b.id === id ? { ...b, cheers: b.cheers + 1 } : b))
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    const newGoal: BucketGoal = {
      id: `b-${Date.now()}`,
      title: newGoalText.trim(),
      category: newGoalCategory,
      completed: false,
      cheers: 1
    };
    setBucketList([newGoal, ...bucketList]);
    setNewGoalText('');
  };

  // Spin fortune
  const handleSpinFortune = () => {
    setIsSpinning(true);
    setActiveFortune(null);
    setTimeout(() => {
      const randomIdx = Math.floor(Math.random() * birthdayFortunes.length);
      setActiveFortune(birthdayFortunes[randomIdx]);
      setIsSpinning(false);
      triggerPartyConfetti();
    }, 800);
  };

  const currentQ = questions[currentQIndex];

  return (
    <section id="birthday-games" className="relative bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4 fill-current text-rose-500" />
            <span>Interactive Arcade & Fun</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            <span>How Well Do You Know {friendName}?</span>
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Test your friendship knowledge, check off birthday goals, and reveal fortunes!
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 bg-slate-100/90 p-1 rounded-2xl self-start sm:self-auto border border-slate-200/60">
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Trivia Quiz</span>
          </button>
          <button
            onClick={() => setActiveTab('bucket')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'bucket'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Age 20 Goals</span>
          </button>
          <button
            onClick={() => setActiveTab('fortune')}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'fortune'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Fortunes</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Trivia Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {!quizFinished ? (
            <div className="bg-gradient-to-br from-rose-50/50 to-amber-50/30 rounded-2xl p-6 border border-rose-100 shadow-sm relative overflow-hidden">
              {/* Progress Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-rose-600 bg-rose-100/80 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Question {currentQIndex + 1} of {questions.length}
                </span>
                <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  Score: <strong className="text-slate-800">{score}</strong>
                </span>
              </div>

              {/* Question Box */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-6 leading-snug">
                {currentQ.question}
              </h3>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {currentQ.options.map((opt, idx) => {
                  let btnStyle = 'bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50/40';

                  if (isAnswered) {
                    if (idx === currentQ.correctAnswer) {
                      btnStyle = 'bg-emerald-50 text-emerald-800 border-emerald-400 font-semibold shadow-sm';
                    } else if (idx === selectedOption) {
                      btnStyle = 'bg-rose-50 text-rose-800 border-rose-400 font-semibold';
                    } else {
                      btnStyle = 'bg-white/50 text-slate-400 border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`p-4 rounded-xl border text-left text-sm transition-all duration-200 flex items-center justify-between gap-3 ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && idx === currentQ.correctAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {isAnswered && idx === selectedOption && idx !== currentQ.correctAnswer && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Controls */}
              {isAnswered && (
                <div className="space-y-4 pt-2 border-t border-rose-100/80 animate-fade-in">
                  <div className="p-3.5 rounded-xl bg-white/90 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5">
                    <HelpCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-semibold mb-0.5">Fun Fact:</strong>
                      {currentQ.explanation}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
                    >
                      <span>{currentQIndex === questions.length - 1 ? 'See Results' : 'Next Question'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Quiz Completed View */
            <div className="bg-gradient-to-br from-amber-50/60 via-rose-50/40 to-orange-50/60 rounded-2xl p-8 border border-amber-200/80 text-center space-y-4 shadow-sm">
              <div className="inline-flex p-4 bg-amber-100 text-amber-600 rounded-full shadow-inner mb-2">
                <Trophy className="w-10 h-10 animate-bounce" />
              </div>
              <h3 className="text-2xl font-black text-slate-800">
                Quiz Completed! 🎉
              </h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                You scored <strong className="text-rose-600 font-extrabold text-base">{score} / {questions.length}</strong> on {friendName}'s birthday trivia quiz!
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleRestartQuiz}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Trivia Question</span>
                </button>
              </div>
            </div>
          )}

          {/* Button to add custom question if quiz isn't finished */}
          {!quizFinished && (
            <div className="flex justify-end">
              <button
                onClick={() => setShowAddModal(true)}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Your Own Question About {friendName}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Age 20 Bucket List */}
      {activeTab === 'bucket' && (
        <div className="space-y-6">
          <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 space-y-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Target className="w-5 h-5 text-rose-500" />
              <span>{friendName}'s Chapter 20 Birthday Bucket List</span>
            </h3>

            {/* List items */}
            <div className="space-y-2.5">
              {bucketList.map((goal) => (
                <div
                  key={goal.id}
                  className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    goal.completed
                      ? 'bg-emerald-50/60 border-emerald-200 text-slate-600'
                      : 'bg-white border-slate-200/80 text-slate-800 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleGoal(goal.id)}
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        goal.completed
                          ? 'bg-emerald-500 border-emerald-600 text-white'
                          : 'border-slate-300 bg-white hover:border-slate-400'
                      }`}
                    >
                      {goal.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                    <div>
                      <span className={`text-sm font-semibold block ${goal.completed ? 'line-through opacity-75' : ''}`}>
                        {goal.title}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500/90">
                        {goal.category}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCheerGoal(goal.id)}
                    className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg text-xs font-bold transition-all flex items-center gap-1 shrink-0"
                  >
                    <Flame className="w-3.5 h-3.5 text-rose-500 fill-current" />
                    <span>{goal.cheers}</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Add new goal form */}
            <form onSubmit={handleAddGoal} className="pt-2 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Suggest a new birthday goal or adventure..."
                value={newGoalText}
                onChange={(e) => setNewGoalText(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <select
                value={newGoalCategory}
                onChange={(e) => setNewGoalCategory(e.target.value as any)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none"
              >
                <option value="Travel">Travel</option>
                <option value="Skill">Skill</option>
                <option value="Fun">Fun</option>
                <option value="Life">Life</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all shrink-0"
              >
                Add Goal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: Birthday Fortunes */}
      {activeTab === 'fortune' && (
        <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white rounded-2xl p-8 text-center space-y-6 shadow-lg relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="inline-flex p-3 bg-white/10 rounded-full backdrop-blur-md border border-white/20">
              <Sparkles className="w-8 h-8 text-amber-300 animate-spin-slow" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              {friendName}'s Birthday Crystal Ball Fortunes
            </h3>
            <p className="text-indigo-200 text-xs sm:text-sm max-w-md mx-auto">
              Spin the cosmic fortune generator to reveal what magical moments chapter 20 holds for {friendName}!
            </p>

            {activeFortune && (
              <div className="p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md text-amber-100 font-medium text-sm sm:text-base leading-relaxed animate-fade-in max-w-lg mx-auto shadow-inner">
                {activeFortune}
              </div>
            )}

            <div>
              <button
                disabled={isSpinning}
                onClick={handleSpinFortune}
                className={`px-6 py-3 bg-gradient-to-r from-amber-400 to-rose-400 hover:from-amber-300 hover:to-rose-300 text-slate-900 rounded-2xl font-extrabold text-sm shadow-xl transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto ${
                  isSpinning ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Gift className="w-4 h-4" />
                <span>{isSpinning ? 'Consulting the Stars...' : 'Reveal My Chapter 20 Fortune'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for adding custom question */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5 animate-scale-up">
            <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
              <Plus className="w-5 h-5 text-rose-500" />
              <span>Add Trivia Question for {friendName}</span>
            </h3>

            <form onSubmit={handleAddQuestion} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Question
                </label>
                <input
                  type="text"
                  required
                  placeholder={`e.g., What is ${friendName}'s favorite pizza topping?`}
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  4 Options (Select the correct one)
                </label>
                <div className="space-y-2">
                  {newOptions.map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="correctIdx"
                        checked={newCorrectIdx === idx}
                        onChange={() => setNewCorrectIdx(idx)}
                        className="text-rose-600 focus:ring-rose-400"
                      />
                      <input
                        type="text"
                        required
                        placeholder={`Option ${idx + 1}`}
                        value={opt}
                        onChange={(e) => {
                          const updated = [...newOptions];
                          updated[idx] = e.target.value;
                          setNewOptions(updated);
                        }}
                        className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Fun Fact / Explanation
                </label>
                <input
                  type="text"
                  placeholder="Explain why this option is correct..."
                  value={newExplanation}
                  onChange={(e) => setNewExplanation(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-all"
                >
                  Save Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
