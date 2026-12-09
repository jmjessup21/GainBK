export function CourtArt() {
  return (
    <div className="court-art" aria-hidden="true">
      <div className="court-grain" />
      <div className="art-topline">
        <span>THE UNDERDOG ISSUE</span>
        <span>VOL. 01</span>
      </div>
      <svg className="court-lines" viewBox="0 0 500 480" fill="none">
        <path d="M-80 45H580V440H-80zM250 45v395" />
        <circle cx="250" cy="242" r="58" />
        <path d="M-50 127H72v230H-50M550 127H428v230h122M-5 78a165 165 0 0 1 0 329M505 78a165 165 0 0 0 0 329" />
        <circle cx="72" cy="242" r="48" />
        <circle cx="428" cy="242" r="48" />
      </svg>
      <div className="seed-type">
        <span>NO.</span>8
      </div>
      <span className="art-star star-one">✳</span>
      <span className="art-star star-two">✳</span>
      <div className="art-ticket">
        <span>
          LOW SEED.
          <br />
          HIGH CEILING.
        </span>
        <small>NBA HISTORY / 1998–99</small>
      </div>
      <div className="art-bottomline">
        <span>FROM THE EIGHTH SEED</span>
        <span>TO THE FINAL STAGE ↗</span>
      </div>
    </div>
  );
}
