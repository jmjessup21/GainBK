import courtside from "./courtside.webp";

export const ARCADE_SOURCE_URL = "https://github.com/jmjessup21/GainBK";
export const ARCADE_ORIGINAL_URL = "https://jmjessup21.github.io/GainBK/";

/**
 * Page structure of the original arcade (web/index.html), minus its own masthead and footer.
 * Element ids are the contract with the vendored engine and must not change; a few class names
 * are prefixed `arc-` because the app already uses the original names for other things.
 */
export const ARCADE_MARKUP = `
<div class="arcade-bar">
  <a href="#" id="homeLink" class="arcade-bar-title">GainBK Arcade</a>
  <nav aria-label="Arcade sections">
    <a href="#librarySection" id="libraryNav">Quiz library</a>
    <a href="#testLog" id="logNav">Test log</a>
  </nav>
</div>

<div id="home">
  <section class="featured" aria-labelledby="featureTitle" id="feature" hidden>
    <div class="arc-feature-copy">
      <p class="feature-label">Featured quiz</p>
      <h1 id="featureTitle"></h1>
      <p id="featurePrompt"></p>
      <div class="feature-actions">
        <a class="play-link" id="featureLink"><span>Open quiz</span><span class="link-arrow" aria-hidden="true"></span></a>
        <span id="featureDetails" class="feature-details"></span>
      </div>
    </div>
    <div class="feature-art" aria-hidden="true"><img src="${courtside}" alt="" class="court-photo" width="1000" height="607"></div>
  </section>

  <section id="librarySection" class="library-section" aria-labelledby="libraryHeading" tabindex="-1">
    <div class="arc-section-title"><h2 id="libraryHeading">Quiz library</h2><span id="libraryCount" role="status"></span></div>
    <div id="quizFilters" class="quiz-filters" role="group" aria-label="Filter quizzes by category"></div>
    <div id="quizList" class="quiz-grid"></div>
  </section>

  <section id="testLog" class="test-log" aria-labelledby="logHeading" tabindex="-1">
    <div class="log-intro">
      <h2 id="logHeading">Test log</h2>
      <p>Finished quizzes are saved on this device. Your log includes the mode, score, time and any guesses the quiz didn’t accept.</p>
    </div>
    <div class="log-tools">
      <span id="logCount" role="status"></span>
      <div class="log-buttons"><button id="exportLog" type="button">Download CSV</button><button id="clearLog" type="button">Clear log</button></div>
    </div>
  </section>
</div>

<div id="quiz" hidden>
  <section class="quiz-banner" aria-labelledby="qTitle">
    <div class="quiz-intro">
      <p id="qMeta" class="quiz-kicker"></p>
      <h1 id="qTitle" tabindex="-1"></h1>
      <p id="qPrompt"></p>
    </div>
    <div class="scoreboard" role="group" aria-label="Scoreboard">
      <div><span class="score-label">Score</span><span class="score-value"><span id="qScore">0</span><small> / <span id="qTotal">0</span></small></span></div>
      <div><span class="score-label" id="clockLabel">Clock</span><span class="score-value" id="qTimer">0:00</span></div>
      <progress id="scoreProgress" max="1" value="0" aria-label="Answer board completion"></progress>
    </div>
  </section>

  <details id="sourceDetails">
    <summary><span id="qStatus"></span><span>Data as of <time id="qDate"></time></span><span id="qSourceCredit"></span><span class="source-toggle">Sources</span></summary>
    <dl id="qSource"></dl>
  </details>

  <section class="play-panel" aria-label="Quiz controls">
    <div id="setupControls">
      <fieldset class="modes">
        <legend>Game mode</legend>
        <div class="mode-options">
          <label class="mode">
            <input type="radio" name="mode" value="crunchtime" checked>
            <span><strong>Crunchtime</strong><small id="crunchLen"></small></span>
          </label>
          <label class="mode">
            <input type="radio" name="mode" value="shootaround">
            <span><strong>Shootaround</strong><small>No time limit</small></span>
          </label>
        </div>
      </fieldset>
      <button type="button" class="game-action" id="startBtn">Tip off</button>
    </div>
    <div id="liveControls" hidden>
      <label for="guess">Your answer</label>
      <div class="guess-line">
        <input id="guess" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="words" enterkeyhint="done" placeholder="Full name or last name" aria-describedby="guessRule" disabled>
      </div>
    </div>
    <p id="guessRule">Use a full name or last name. Nicknames and initials are excluded. Shared last names fill every matching player. Answers fill in as you type; there is no Enter button.</p>
    <p id="feedback" role="status" aria-atomic="true"></p>
    <div class="giveup-row">
      <button type="button" class="game-giveup" id="giveUp" disabled aria-describedby="giveUpHint"><span aria-hidden="true">⚑</span> <span id="giveUpLabel">Give up</span></button>
      <span id="giveUpHint">Ends the round and shows the full key.</span>
    </div>
  </section>

  <section class="answer-section" aria-labelledby="boardHeading">
    <h2 id="boardHeading" tabindex="-1">Answer board</h2>
    <table class="slots" aria-labelledby="boardHeading">
      <thead><tr><th scope="col" id="labelHead">Rank</th><th scope="col" id="statHead" hidden>Stat</th><th scope="col">Team</th><th scope="col">Player</th></tr></thead>
      <tbody id="slotBody"></tbody>
    </table>
  </section>
</div>

<dialog id="results" aria-labelledby="rHead" aria-describedby="rLine" hidden>
  <div class="result-top">
    <p class="quiz-kicker" id="rMode"></p>
    <h2 id="rHead">Final score</h2>
    <div class="arc-result-score"><span id="rScore">0</span><small> / <span id="rTotal">0</span></small></div>
  </div>
  <div class="result-body">
    <p id="rLine"></p>
    <dl class="result-stats">
      <div><dt>Answered</dt><dd id="rPct"></dd></div>
      <div><dt>Time</dt><dd id="rTime"></dd></div>
      <div><dt>Personal best</dt><dd id="rBest"></dd></div>
    </dl>
    <div class="arc-result-actions">
      <button type="button" id="rReview" class="game-action" autofocus>See the full key</button>
      <button type="button" id="rAgain" class="game-secondary">Play again</button>
      <button type="button" id="rHome" class="game-link">All quizzes</button>
    </div>
  </div>
</dialog>

<p class="arcade-credits">
  The GainBK arcade, by the same maker, brought in from its
  <a href="${ARCADE_SOURCE_URL}" target="_blank" rel="noopener noreferrer">public source<span class="quiz-visually-hidden"> (opens in a new tab)</span></a>.
  Scores are saved on this device only; scores from the
  <a href="${ARCADE_ORIGINAL_URL}" target="_blank" rel="noopener noreferrer">original arcade site<span class="quiz-visually-hidden"> (opens in a new tab)</span></a>
  do not carry over.
  <span id="buildStamp"></span>. Independent project. Unaffiliated with the NBA or NFL.
</p>
`;
