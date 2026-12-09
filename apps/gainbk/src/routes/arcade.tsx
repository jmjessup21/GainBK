import { createFileRoute, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ARCADE_MARKUP } from "../arcade/markup";
import { loadArcadeLibrary, mountArcade } from "../arcade/engine";

export const Route = createFileRoute("/arcade")({
  head: () => ({
    meta: [
      { title: "Arcade · GainBK" },
      {
        name: "description",
        content:
          "The GainBK arcade: name every answer on the board in timed Crunchtime or untimed Shootaround.",
      },
      { property: "og:title", content: "Arcade · GainBK" },
      {
        property: "og:description",
        content:
          "The GainBK arcade: name every answer on the board in timed Crunchtime or untimed Shootaround.",
      },
    ],
  }),
  component: ArcadePage,
});

const LOADING = { __html: '<p class="loading-state" role="status">Opening the arcade…</p>' };

function ArcadePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  // Empty while the visitor is on their way to another page, so leaving never looks like "Back".
  const here = useLocation({ select: (location) => location.pathname === "/arcade" });
  const hash = useLocation({ select: (location) => location.hash });
  // What the game is showing ("" = library), and how to stop it.
  const game = useRef<{ quiz: string; stop: (() => void) | null; ids: Set<string> }>({
    quiz: "",
    stop: null,
    ids: new Set(),
  });

  const start = (quizId: string) => {
    const root = rootRef.current;
    if (!root) return;
    game.current.stop?.();
    game.current.quiz = "";
    root.innerHTML = ARCADE_MARKUP;
    game.current.stop = mountArcade(root, {
      initialQuiz: quizId,
      onQuizChange: (next) => {
        game.current.quiz = next;
        // Opening a quiz adds a history step, so the phone or browser Back returns to the library.
        if (window.location.hash.slice(1) !== next) {
          void navigate({ to: "/arcade", ...(next ? { hash: next } : {}), resetScroll: false });
        }
      },
    });
  };

  useEffect(() => {
    game.current.ids = new Set(loadArcadeLibrary().quizzes.map((quiz) => quiz.id));
    const wanted = window.location.hash.slice(1);
    start(game.current.ids.has(wanted) ? wanted : "");
    return () => {
      game.current.stop?.();
      game.current.stop = null;
    };
    // Starts once; later address changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Back / Forward: bring the game in line with the address.
  useEffect(() => {
    const state = game.current;
    if (!state.stop || !here) return;
    const wanted = state.ids.has(hash) ? hash : "";
    if (wanted === state.quiz) return;
    if (wanted) {
      start(wanted);
      return;
    }
    // The game's own "home" control asks before abandoning a running round.
    rootRef.current?.querySelector<HTMLElement>('[id="homeLink"]')?.click();
    if (state.quiz)
      void navigate({ to: "/arcade", hash: state.quiz, replace: true, resetScroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, here]);

  return (
    <div className="arcade-page">
      {/* The game fills this element itself; React never manages what is inside it. */}
      <div ref={rootRef} className="arcade-root" dangerouslySetInnerHTML={LOADING} />
    </div>
  );
}
