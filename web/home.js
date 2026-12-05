(function () {
  "use strict";

  const categories = new Map([
    ["career-leaders", "Career leaders"],
    ["champions", "Finals MVPs"],
    ["award-voting", "MVP voting"]
  ]);
  const featuredId = "nba-finals-mvp-1990s";
  const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
  });
  let filter = "";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function dateLabel(value) {
    const date = new Date(value + "T00:00:00Z");
    return Number.isNaN(date.getTime()) ? value : dateFormat.format(date);
  }

  function clockLabel(seconds) {
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  }

  function quizLink(anchor, quiz, openQuiz) {
    anchor.href = "#" + encodeURIComponent(quiz.id);
    anchor.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openQuiz(quiz.id);
    };
  }

  function renderFeature(quizzes, openQuiz) {
    const quiz = quizzes.find(item => item.id === featuredId) || quizzes[0];
    document.getElementById("feature").hidden = !quiz;
    if (!quiz) return;

    const title = document.getElementById("featureTitle");
    const prompt = document.getElementById("featurePrompt");
    if (quiz.id === featuredId) {
      title.replaceChildren(element("span", "", "1990s"), " ", element("span", "feature-emphasis", "Finals MVPs"));
      prompt.textContent = "Name the NBA Finals MVP for every championship season from 1990 to 1999.";
    } else {
      title.textContent = quiz.title;
      prompt.textContent = quiz.prompt;
    }
    document.getElementById("featureDetails").textContent =
      quiz.slots.length + " answers · " + clockLabel(quiz.timeLimitSec) + " Crunchtime";
    quizLink(document.getElementById("featureLink"), quiz, openQuiz);
  }

  function categoryTitle(template) {
    return categories.get(template) || template;
  }

  // Mix categories in the full library, keeping the source order within each one.
  function libraryOrder(quizzes, templates) {
    const groups = templates.map(template => quizzes.filter(quiz => quiz.template === template));
    const ordered = [];
    const longest = Math.max(0, ...groups.map(group => group.length));
    for (let i = 0; i < longest; i++) {
      for (const group of groups) {
        if (group[i]) ordered.push(group[i]);
      }
    }
    return ordered;
  }

  function quizCard(quiz, bestFor, openQuiz) {
    const link = element("a", "quiz-card");
    quizLink(link, quiz, openQuiz);

    const top = element("div", "card-top");
    const category = element("span", "card-category");
    const mark = element("i", "category-mark");
    mark.setAttribute("aria-hidden", "true");
    mark.dataset.template = quiz.template;
    category.append(mark, quiz.league + " · " + categoryTitle(quiz.template));
    const verified = quiz.status === "verified";
    const status = element("span", "key-status", verified ? "Verified" : "Draft key");
    status.dataset.verified = String(verified);
    top.append(category, status);

    const title = element("h3", "card-title", quiz.title);
    const facts = element("p", "card-facts",
      quiz.slots.length + " answers · " + clockLabel(quiz.timeLimitSec) + " Crunchtime");
    const bottom = element("div", "card-bottom");
    const date = element("time", "", dateLabel(quiz.asOf));
    date.dateTime = quiz.asOf;
    const sourceDate = element("span");
    sourceDate.append("As of ", date);
    const arrow = element("span", "link-arrow");
    arrow.setAttribute("aria-hidden", "true");
    bottom.append(sourceDate, arrow);
    link.append(top, title, facts);
    const bests = [];
    for (const [mode, label] of [["crunchtime", "Crunchtime"], ["shootaround", "Shootaround"]]) {
      const best = bestFor(quiz.id, mode);
      if (best) bests.push(label + " " + best.score + "/" + quiz.slots.length);
    }
    if (bests.length) link.append(element("p", "card-best", "Best · " + bests.join(" · ")));
    link.append(bottom);
    return link;
  }

  function render({ quizzes, bestFor, openQuiz, logCount }) {
    renderFeature(quizzes, openQuiz);
    const available = new Set(quizzes.map(quiz => quiz.template));
    const templates = [...new Set([...categories.keys(), ...available])].filter(key => available.has(key));
    if (!available.has(filter)) filter = "";
    const ordered = libraryOrder(quizzes, templates);
    const filters = document.getElementById("quizFilters");
    const list = document.getElementById("quizList");
    const count = document.getElementById("libraryCount");

    function updateLibrary() {
      const visible = filter ? ordered.filter(quiz => quiz.template === filter) : ordered;
      count.textContent = visible.length + (visible.length === 1 ? " quiz" : " quizzes");
      for (const button of filters.children) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
      }
      list.replaceChildren(...visible.map(quiz => quizCard(quiz, bestFor, openQuiz)));
      if (!visible.length) list.append(element("p", "library-empty", "No quizzes available."));
    }

    filters.replaceChildren(...["", ...templates].map(template => {
      const button = element("button", "filter-button", template ? categoryTitle(template) : "All quizzes");
      button.type = "button";
      button.dataset.filter = template;
      button.setAttribute("aria-controls", "quizList");
      button.onclick = () => {
        filter = template;
        updateLibrary();
      };
      return button;
    }));
    updateLibrary();

    document.getElementById("logCount").textContent = logCount + (logCount === 1 ? " record saved" : " records saved");
  }

  window.GainBKHome = { render };
})();
