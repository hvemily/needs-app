import { useEffect, useMemo, useState, useRef } from "react";

const CORE_CARDS = [
  {
    id: "yes",
    label: "Ja",
    emoji: "✅",
    phrase: "Ja.",
    tone: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-950",
  },
  {
    id: "no",
    label: "Nei",
    emoji: "✋",
    phrase: "Nei.",
    tone: "bg-rose-50 border-rose-200",
    text: "text-rose-950",
  },
  {
    id: "pain",
    label: "Smerte",
    emoji: "😣",
    phrase: "Jeg har vondt.",
    detail: "pain",
    tone: "bg-red-50 border-red-200",
    text: "text-red-950",
  },
  {
    id: "toilet",
    label: "Toalett",
    emoji: "🚽",
    phrase: "Jeg må på toalettet.",
    tone: "bg-sky-50 border-sky-200",
    text: "text-sky-950",
  },
  {
    id: "water",
    label: "Drikke",
    emoji: "💧",
    phrase: "Jeg vil ha drikke.",
    detail: "drink",
    tone: "bg-blue-50 border-blue-200",
    text: "text-blue-950",
  },
  {
    id: "food",
    label: "Mat",
    emoji: "🍽️",
    phrase: "Jeg vil ha mat.",
    detail: "food",
    tone: "bg-amber-50 border-amber-200",
    text: "text-amber-950",
  },
  {
    id: "help",
    label: "Hjelp",
    emoji: "🔔",
    phrase: "Jeg trenger hjelp nå.",
    tone: "bg-violet-50 border-violet-200",
    text: "text-violet-950",
    urgent: true,
  },
  {
    id: "light-off",
    label: "Lys av",
    emoji: "🌙",
    phrase: "Kan du skru av lyset?",
    tone: "bg-slate-100 border-slate-300",
    text: "text-slate-950",
  },
  {
    id: "light-on",
    label: "Lys på",
    emoji: "💡",
    phrase: "Kan du skru på lyset?",
    tone: "bg-yellow-50 border-yellow-200",
    text: "text-yellow-950",
  },
  {
    id: "cold",
    label: "Kald",
    emoji: "🥶",
    phrase: "Jeg fryser.",
    tone: "bg-cyan-50 border-cyan-200",
    text: "text-cyan-950",
  },
  {
    id: "warm",
    label: "Varm",
    emoji: "🥵",
    phrase: "Jeg er for varm.",
    tone: "bg-orange-50 border-orange-200",
    text: "text-orange-950",
  },
  {
    id: "rest",
    label: "Hvile",
    emoji: "🛌",
    phrase: "Jeg vil hvile.",
    tone: "bg-indigo-50 border-indigo-200",
    text: "text-indigo-950",
  },
  {
    id: "turn",
    label: "Snu meg",
    emoji: "↪️",
    phrase: "Kan du hjelpe meg å snu meg?",
    tone: "bg-stone-50 border-stone-200",
    text: "text-stone-950",
  },
  {
    id: "afraid",
    label: "Redd",
    emoji: "🤍",
    phrase: "Jeg er redd. Vær hos meg.",
    tone: "bg-pink-50 border-pink-200",
    text: "text-pink-950",
  },
  {
    id: "stop",
    label: "Stopp",
    emoji: "🛑",
    phrase: "Stopp.",
    tone: "bg-neutral-100 border-neutral-300",
    text: "text-neutral-950",
  },
  {
    id: "repeat",
    label: "Si igjen",
    emoji: "🔁",
    phrase: "Kan du si det igjen?",
    tone: "bg-teal-50 border-teal-200",
    text: "text-teal-950",
  },
];

const SIMPLE_CARD_IDS = ["yes", "no", "pain", "toilet", "water", "help"];

const HIGH_CONTRAST_CARD_TONES = {
  yes: "bg-emerald-900 border-white",
  no: "bg-rose-900 border-white",
  pain: "bg-red-900 border-white",
  toilet: "bg-sky-900 border-white",
  water: "bg-blue-900 border-white",
  food: "bg-amber-900 border-white",
  help: "bg-violet-900 border-white",
  "light-off": "bg-slate-900 border-white",
  "light-on": "bg-yellow-900 border-white",
  cold: "bg-cyan-900 border-white",
  warm: "bg-orange-900 border-white",
  rest: "bg-indigo-900 border-white",
  turn: "bg-stone-900 border-white",
  afraid: "bg-pink-900 border-white",
  stop: "bg-neutral-950 border-white",
  repeat: "bg-teal-900 border-white",
};

const DETAIL_GROUPS = {
  pain: {
    title: "Hvor gjør det vondt?",
    intro: "Jeg har vondt.",
    options: [
      { label: "Hode", emoji: "🧠", phrase: "Jeg har vondt i hodet." },
      { label: "Hals", emoji: "🗣️", phrase: "Jeg har vondt i halsen." },
      { label: "Bryst", emoji: "🫁", phrase: "Jeg har vondt i brystet." },
      { label: "Mage", emoji: "🤰", phrase: "Jeg har vondt i magen." },
      { label: "Rygg", emoji: "🧍", phrase: "Jeg har vondt i ryggen." },
      { label: "Arm", emoji: "💪", phrase: "Jeg har vondt i armen." },
      { label: "Bein", emoji: "🦵", phrase: "Jeg har vondt i beinet." },
      { label: "Overalt", emoji: "😣", phrase: "Jeg har vondt overalt." },
    ],
    scale: true,
  },
  drink: {
    title: "Hva vil du drikke?",
    intro: "Jeg vil ha drikke.",
    options: [
      { label: "Vann", emoji: "💧", phrase: "Jeg vil ha vann." },
      { label: "Saft", emoji: "🥤", phrase: "Jeg vil ha saft." },
      { label: "Te", emoji: "🍵", phrase: "Jeg vil ha te." },
      { label: "Isbiter", emoji: "🧊", phrase: "Jeg vil ha isbiter." },
    ],
  },
  food: {
    title: "Hva trenger du?",
    intro: "Jeg vil ha mat.",
    options: [
      { label: "Litt mat", emoji: "🍽️", phrase: "Jeg vil ha litt mat." },
      { label: "Noe mykt", emoji: "🥣", phrase: "Jeg vil ha noe mykt å spise." },
      { label: "Noe søtt", emoji: "🍮", phrase: "Jeg vil ha noe søtt." },
      { label: "Ikke sulten", emoji: "✋", phrase: "Jeg er ikke sulten." },
    ],
  },
};

const PAIN_SCALE = [
  { value: 1, emoji: "🙂", phrase: "Smerten er svak." },
  { value: 2, emoji: "😐", phrase: "Smerten er litt vond." },
  { value: 3, emoji: "😟", phrase: "Smerten er middels vond." },
  { value: 4, emoji: "😢", phrase: "Smerten er veldig vond." },
  { value: 5, emoji: "😭", phrase: "Smerten er uutholdelig." },
];

function getNorwegianVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();

  return (
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("nb")) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("no")) ||
    voices.find((voice) => /norwegian|norsk|nora|henrik|liv/i.test(`${voice.name} ${voice.lang}`)) ||
    null
  );
}

function speakNorwegian(text, speechEnabled = true) {
  if (!speechEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const norwegianVoice = getNorwegianVoice();

  utterance.lang = norwegianVoice?.lang || "nb-NO";
  utterance.voice = norwegianVoice;
  utterance.rate = 0.78;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}

function BigCard({ card, onSelect, isHighContrast }) {
  const toneClass = isHighContrast ? HIGH_CONTRAST_CARD_TONES[card.id] || "bg-[#558B8E] border-white" : card.tone;
  const textClass = isHighContrast ? "text-white" : card.text;

  return (
    <button
      type="button"
      onClick={() => onSelect(card)}
      className={`min-h-52 rounded-[2rem] border-4 ${toneClass} ${textClass} p-5 shadow-sm transition active:scale-[0.98] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40 sm:min-h-60`}
      aria-label={card.phrase}
    >
      <span className="block text-5xl leading-none sm:text-7xl" aria-hidden="true">
        {card.emoji}
      </span>
      <span className="mt-3 block text-2xl font-black tracking-tight sm:text-3xl">{card.label}</span>
    </button>
  );
}

function DetailPanel({ activeGroup, lastMessage, onBack, onSpeak, isHighContrast }) {
  const group = DETAIL_GROUPS[activeGroup];
  if (!group) return null;

  return (
        <section className="fixed inset-0 z-50 overflow-y-auto bg-[#558B8E]/15 p-3 backdrop-blur-sm sm:p-6">
      <div className={`mx-auto flex min-h-full max-w-5xl flex-col rounded-[2rem] p-4 shadow-2xl sm:p-6 ${isHighContrast ? "bg-[#121212] text-white" : "bg-white text-[#558B8E]"}`}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className={`rounded-3xl border-4 px-6 py-4 text-2xl font-black shadow-sm focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40 ${isHighContrast ? "border-white bg-[#121212] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"}`}
          >
            ← Tilbake
          </button>
          <button
            type="button"
            onClick={() => onSpeak(lastMessage || group.intro)}
            className="rounded-3xl bg-[#558B8E] px-6 py-4 text-2xl font-black text-white shadow-sm focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
          >
            🔊 Si igjen
          </button>
        </div>

        <h2 className="mb-4 text-center text-4xl font-black tracking-tight text-[#558B8E] sm:text-5xl">
          {group.title}
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {group.options.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => onSpeak(option.phrase)}
              className={`min-h-36 rounded-[2rem] border-4 p-4 shadow-sm transition active:scale-[0.98] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40 sm:min-h-44 ${
                isHighContrast ? "border-white bg-[#558B8E] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"
              }`}
              aria-label={option.phrase}
            >
              <span className="block text-5xl leading-none sm:text-7xl" aria-hidden="true">
                {option.emoji}
              </span>
              <span className="mt-3 block text-2xl font-black sm:text-3xl">{option.label}</span>
            </button>
          ))}
        </div>

        {group.scale && (
            <div className="mt-6 rounded-[2rem] border-4 border-[#558B8E] bg-white p-4">
            <h3 className="mb-4 text-center text-3xl font-black text-[#558B8E]">Hvor vondt?</h3>
            <div className="grid grid-cols-5 gap-2 sm:gap-4">
              {PAIN_SCALE.map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => onSpeak(level.phrase)}
                  className={`min-h-28 rounded-[1.5rem] border-4 p-2 shadow-sm transition active:scale-[0.98] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40 ${
                    isHighContrast ? "border-white bg-[#558B8E] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"
                  }`}
                  aria-label={level.phrase}
                >
                  <span className="block text-4xl sm:text-6xl" aria-hidden="true">
                    {level.emoji}
                  </span>
                  <span className="mt-1 block text-xl font-black sm:text-2xl">{level.value}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function NaerAACPrototype() {
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return undefined;
    }

    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const [lastMessage, setLastMessage] = useState("Trykk på det du trenger.");
  const [activeGroup, setActiveGroup] = useState(null);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [isExtraSimple, setIsExtraSimple] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [recentCards, setRecentCards] = useState([]);
  const [customCards, setCustomCards] = useState(() => {
    try {
      if (typeof window === "undefined") return [];
      const raw = localStorage.getItem("naer_custom_cards_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [editCard, setEditCard] = useState(null);
  const [modalEmoji, setModalEmoji] = useState("");
  const [modalLabel, setModalLabel] = useState("");
  const [modalPhrase, setModalPhrase] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [cardToDelete, setCardToDelete] = useState(null);
  const [lastDeletedCard, setLastDeletedCard] = useState(null);
  const [showUndoToast, setShowUndoToast] = useState(false);
  const undoTimerRef = useRef(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const cards = useMemo(() => {
    if (!isExtraSimple) {
      return [...customCards, ...CORE_CARDS];
    }

    return CORE_CARDS.filter((card) => SIMPLE_CARD_IDS.includes(card.id));
  }, [isExtraSimple, customCards]);

  useEffect(() => {
    try {
      localStorage.setItem("naer_custom_cards_v1", JSON.stringify(customCards));
    } catch {
      // ignore
    }
  }, [customCards]);

  const emergencyCard = CORE_CARDS.find((card) => card.id === "help");
  const yesCard = CORE_CARDS.find((card) => card.id === "yes");
  const noCard = CORE_CARDS.find((card) => card.id === "no");

  function handleSpeak(text) {
    setLastMessage(text);
    speakNorwegian(text, speechEnabled);
  }

  function handleSelect(card) {
    handleSpeak(card.phrase);
    setRecentCards((previous) => {
      const next = [card, ...previous.filter((item) => item.id !== card.id)];
      return next.slice(0, 3);
    });
    if (card.detail) {
      setActiveGroup(card.detail);
    }
  }

  function addCustomCard({ label, emoji, phrase }) {
    const id = `custom-${Date.now()}`;
    const newCard = {
      id,
      label: label || "Eget kort",
      emoji: emoji || "⭐",
      phrase: phrase || label || "",
      tone: "bg-white border-[#558B8E]",
      text: "text-[#558B8E]",
    };
    setCustomCards((prev) => [newCard, ...prev]);
    setShowAddModal(false);
    // speak to confirm
    handleSpeak(newCard.phrase);
  }

  function openAddModal() {
    setEditCard(null);
    setModalEmoji("");
    setModalLabel("");
    setModalPhrase("");
    setShowAddModal(true);
  }

  function openEditModal(card) {
    setEditCard(card);
    setModalEmoji(card.emoji || "");
    setModalLabel(card.label || "");
    setModalPhrase(card.phrase || "");
    setShowAddModal(true);
  }

  function editCustomCard({ id, label, emoji, phrase }) {
    setCustomCards((prev) => prev.map((c) => (c.id === id ? { ...c, label, emoji, phrase } : c)));
    setShowAddModal(false);
    setEditCard(null);
    handleSpeak(phrase || label);
  }

  function deleteCustomCard(id) {
    const removed = customCards.find((c) => c.id === id) || null;
    setCustomCards((prev) => prev.filter((c) => c.id !== id));
    setRecentCards((prev) => prev.filter((r) => r.id !== id));
    if (removed) {
      setLastDeletedCard(removed);
      setShowUndoToast(true);
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      undoTimerRef.current = setTimeout(() => {
        setShowUndoToast(false);
        setLastDeletedCard(null);
        undoTimerRef.current = null;
      }, 5000);
    }
  }

  function confirmDeleteSelected() {
    if (!cardToDelete) return;
    deleteCustomCard(cardToDelete.id);
    setCardToDelete(null);
    setShowDeleteConfirm(false);
  }

  function restoreLastDeleted() {
    if (!lastDeletedCard) return;
    setCustomCards((prev) => [lastDeletedCard, ...prev]);
    setShowUndoToast(false);
    if (undoTimerRef.current) {
      clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    setLastDeletedCard(null);
  }

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) {
        clearTimeout(undoTimerRef.current);
        undoTimerRef.current = null;
      }
    };
  }, []);

  return (
    <main
      className={`min-h-screen ${
        isHighContrast ? "bg-black text-white" : "bg-[#CDE5E8] text-[#558B8E]"
      } p-3 sm:p-6`}
      lang="nb"
    >
      <div className="mx-auto max-w-6xl pb-12">
        {showHeader ? (
          <header className={`mb-4 rounded-[2rem] border-4 ${isHighContrast ? "border-white bg-[#121212]" : "border-[#558B8E] bg-white"} p-4 shadow-sm sm:p-5`}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className={`text-sm font-black uppercase tracking-[0.3em] ${isHighContrast ? "text-white/70" : "text-neutral-500"}`}>Velkommen</p>
                <h1 className={`text-4xl font-black tracking-tight sm:text-6xl ${isHighContrast ? "text-white" : ""}`}>Needs</h1>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSpeechEnabled((value) => !value)}
                  className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
                  aria-pressed={speechEnabled}
                >
                  {speechEnabled ? "🔊 Tale på" : "🔇 Tale av"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsHighContrast((value) => !value)}
                  className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
                  aria-pressed={isHighContrast}
                >
                  ◐ Kontrast
                </button>
                <button
                  type="button"
                  onClick={() => setIsExtraSimple((value) => !value)}
                  className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
                  aria-pressed={isExtraSimple}
                >
                  {isExtraSimple ? "6 valg" : "Alle valg"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuide((value) => !value)}
                  className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
                >
                  ? Hjelp
                </button>
                <button
                  type="button"
                  onClick={() => openAddModal()}
                  className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
                >
                  Legg til kort
                </button>
                <button
                  type="button"
                  onClick={() => setShowHeader(false)}
                  className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
                >
                  Skjul header
                </button>
              </div>
            </div>
          </header>
        ) : (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={() => setShowHeader(true)}
              className="rounded-2xl border-4 border-[#558B8E] bg-white px-4 py-3 text-lg font-black text-[#121212] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
            >
              Vis header
            </button>
          </div>
        )}

        <section className="sticky top-3 z-20 mb-4 rounded-[2rem] border-4 border-[#558B8E] bg-[#558B8E] p-4 text-white shadow-lg sm:p-5">
          <p className="mb-1 text-sm font-black uppercase tracking-[0.25em] text-white/80">Sist valgt</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-3xl font-black tracking-tight sm:text-5xl">{lastMessage}</p>
            <button
              type="button"
              onClick={() => handleSpeak(lastMessage)}
              className="rounded-3xl bg-white px-6 py-4 text-2xl font-black text-[#558B8E] focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40"
            >
              🔊 Si igjen
            </button>
          </div>
        </section>

        {showGuide && (
          <section className={`mb-4 rounded-[2rem] border-4 ${isHighContrast ? "border-white bg-[#121212]" : "border-[#558B8E] bg-white"} p-5 shadow-sm`}>
            <h2 className={`mb-2 text-2xl font-black ${isHighContrast ? "text-white" : "text-[#558B8E]"}`}>For pårørende</h2>
            <p className={`max-w-3xl text-xl leading-relaxed ${isHighContrast ? "text-white/90" : "text-neutral-900"}`}>
              Hold skjermen nær personen. Still ett spørsmål av gangen. La personen få tid. Bruk ja/nei først hvis det er vanskelig å velge. Trykk på kortet sammen med personen hvis de trenger hjelp.
            </p>
          </section>
        )}

        {showAddModal && (
          <section className="fixed inset-0 z-40 overflow-y-auto bg-black/40 p-3 sm:p-6">
            <div className="mx-auto max-w-lg rounded-[1.25rem] bg-white p-6 shadow-2xl">
              <h3 className="text-2xl font-black mb-3">{editCard ? "Rediger kort" : "Legg til eget kort"}</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editCard) {
                    editCustomCard({ id: editCard.id, label: modalLabel, emoji: modalEmoji, phrase: modalPhrase });
                  } else {
                    addCustomCard({ emoji: modalEmoji, label: modalLabel, phrase: modalPhrase });
                  }
                }}
              >
                <label className="block mb-2">
                  Emoji
                  <input name="emoji" value={modalEmoji} onChange={(e) => setModalEmoji(e.target.value)} placeholder="😀" className="mt-1 w-full rounded-md border px-3 py-2" />
                </label>
                <label className="block mb-2">
                  Etikett
                  <input name="label" value={modalLabel} onChange={(e) => setModalLabel(e.target.value)} placeholder="Navn på kort" className="mt-1 w-full rounded-md border px-3 py-2" required />
                </label>
                <label className="block mb-4">
                  Setning (hva som sies når kortet trykkes)
                  <input name="phrase" value={modalPhrase} onChange={(e) => setModalPhrase(e.target.value)} placeholder="Skrive f.eks. 'Daniel' eller 'Jeg vil ha Daniel'" className="mt-1 w-full rounded-md border px-3 py-2" required />
                </label>

                <div className="flex gap-3">
                  <button type="submit" className="flex-1 rounded-[1rem] bg-[#558B8E] px-4 py-3 text-white font-bold">{editCard ? "Lagre" : "Legg til"}</button>
                  <button type="button" onClick={() => { setShowAddModal(false); setEditCard(null); }} className="flex-1 rounded-[1rem] border px-4 py-3 font-bold">Avbryt</button>
                </div>
              </form>
            </div>
          </section>
        )}

        {emergencyCard && (
          <section aria-label="Nød" className="mb-4">
            <button
              type="button"
              onClick={() => handleSelect(emergencyCard)}
              className="w-full rounded-[2rem] border-4 border-red-700 bg-red-700 px-6 py-6 text-3xl font-black text-white shadow-lg transition hover:bg-red-800 focus:outline-none focus:ring-8 focus:ring-red-500/40 sm:text-4xl"
            >
              🔔 NØD – Jeg trenger hjelp nå
            </button>
          </section>
        )}

        {recentCards.length > 0 && (
          <section className={`mb-4 rounded-[2rem] border-4 ${isHighContrast ? "border-white bg-[#121212] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"} p-4 shadow-sm`}>
            <h2 className={`mb-3 text-xl font-black ${isHighContrast ? "text-white" : "text-[#558B8E]"}`}>Brukte nylig</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {recentCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelect(card)}
                  className={`rounded-[1.5rem] border-4 p-4 text-left font-black shadow-sm transition focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40 ${
                    isHighContrast ? "border-white bg-[#558B8E] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"
                  }`}
                >
                  <span className="block text-3xl leading-none">{card.emoji}</span>
                  <span className="mt-2 text-lg sm:text-xl">{card.label}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {customCards.length > 0 && (
          <section className={`mb-4 rounded-[2rem] border-4 ${isHighContrast ? "border-white bg-[#121212] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"} p-4 shadow-sm`}>
            <h2 className={`mb-3 text-xl font-black ${isHighContrast ? "text-white" : "text-[#558B8E]"}`}>Egne kort</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {customCards.map((card) => (
                <div key={card.id} className="relative">
                  <button
                    type="button"
                    onClick={() => handleSelect(card)}
                    className={`w-full rounded-[1.5rem] border-4 p-4 text-left font-black shadow-sm transition focus:outline-none focus:ring-8 focus:ring-[#558B8E]/40 ${
                      isHighContrast ? (card.id.startsWith('custom-') ? 'border-white bg-[#558B8E] text-white' : 'border-white bg-[#558B8E] text-white') : (card.tone || 'border-[#558B8E] bg-white text-[#558B8E]')
                    }`}
                  >
                    <span className="block text-3xl leading-none">{card.emoji}</span>
                    <span className="mt-2 text-lg sm:text-xl">{card.label}</span>
                  </button>
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button onClick={() => openEditModal(card)} className="rounded p-1 bg-white/90 text-sm">Rediger</button>
                    <button onClick={() => { setCardToDelete(card); setShowDeleteConfirm(true); }} className="rounded p-1 bg-red-600 text-white text-sm">Slett</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {showDeleteConfirm && cardToDelete && (
          <section className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="max-w-md w-full rounded-[1rem] bg-white p-6">
              <h3 className="text-xl font-bold mb-4">Slett kort?</h3>
              <p className="mb-4">Er du sikker på at du vil slette kortet "{cardToDelete.label}"? Denne handlingen kan ikke angres.</p>
              <div className="flex gap-3">
                <button onClick={() => { confirmDeleteSelected(); }} className="flex-1 rounded-[0.75rem] bg-red-600 text-white px-4 py-3 font-bold">Slett</button>
                <button onClick={() => { setShowDeleteConfirm(false); setCardToDelete(null); }} className="flex-1 rounded-[0.75rem] border px-4 py-3 font-bold">Avbryt</button>
              </div>
            </div>
          </section>
        )}

        <section aria-label="Viktige behov" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {cards.map((card) => (
            <BigCard key={card.id} card={card} onSelect={handleSelect} isHighContrast={isHighContrast} />
          ))}
        </section>

        <footer className={`mt-5 rounded-[2rem] border-4 ${isHighContrast ? "border-white bg-[#121212] text-white" : "border-[#558B8E] bg-white text-[#558B8E]"} p-4 text-center text-lg font-bold`}>
          Første testversjon. Må alltid testes med reelle brukere, pårørende og helst logoped/helsepersonell før faktisk bruk.
        </footer>
      </div>

      <div className={`fixed inset-x-0 bottom-0 z-10 border-t px-2 py-2 sm:px-4 ${isHighContrast ? "border-white bg-black/90" : "border-[#e6f3f4] bg-white/90"}`}>
        <div className="mx-auto flex max-w-6xl gap-2">
          <button
            type="button"
            onClick={() => yesCard && handleSelect(yesCard)}
            className="flex-1 rounded-[1rem] border-2 border-[#2f7a4f] bg-[#2f7a4f] px-3 py-3 text-lg font-bold text-white transition hover:bg-[#3a8b61] focus:outline-none focus:ring-4 focus:ring-[#558B8E]/30"
          >
            Ja
          </button>
          <button
            type="button"
            onClick={() => noCard && handleSelect(noCard)}
            className="flex-1 rounded-[1rem] border-2 border-[#9c2f2f] bg-[#9c2f2f] px-3 py-3 text-lg font-bold text-white transition hover:bg-[#b33a3a] focus:outline-none focus:ring-4 focus:ring-[#558B8E]/30"
          >
            Nei
          </button>
        </div>
      </div>

      {showUndoToast && lastDeletedCard && (
        <div className="fixed right-4 bottom-24 z-50">
          <div className="rounded-lg bg-[#121212] text-white px-4 py-3 shadow-lg flex items-center gap-3">
            <span>Kort slettet</span>
            <button onClick={restoreLastDeleted} className="underline font-bold">Angre</button>
          </div>
        </div>
      )}

      <DetailPanel
        activeGroup={activeGroup}
        lastMessage={lastMessage}
        onBack={() => setActiveGroup(null)}
        onSpeak={handleSpeak}
        isHighContrast={isHighContrast}
      />
    </main>
  );
}
