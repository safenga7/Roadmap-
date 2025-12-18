import { useState } from "react";
import Navbar from "../components/Navbar";

function StylingDemo() {
  const [theme, setTheme] = useState("calm"); // calm | neon

  const isNeon = theme === "neon";

  // Inline styles example
  const inlineBoxStyle = {
    borderRadius: 18,
    padding: 16,
    border: "1px solid rgba(255,255,255,0.10)",
    background: isNeon ? "rgba(236,72,153,0.18)" : "rgba(255,255,255,0.06)"
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="styleWrap">
          <div className="styleTop">
            <div>
              <h1 className="pageTitle">Styling Lab</h1>
              <p className="pageSub">
                3 ways to style React: <b>Global CSS</b>, <b>Conditional classes</b>, and <b>Inline styles</b>.
              </p>
            </div>

            <button
              className={isNeon ? "btn btn-primary" : "btn"}
              onClick={() => setTheme(isNeon ? "calm" : "neon")}
            >
              Toggle Theme: {isNeon ? "Neon" : "Calm"}
            </button>
          </div>

          <div className="styleGrid">
            {/* 1) Global CSS box */}
            <div className="styleCard">
              <div className="styleBadge">Global CSS</div>
              <h3 className="styleTitle">Styled from App.css</h3>
              <p className="styleDesc">
                This card gets its look from global classes (no inline styles here).
              </p>

              <div className="styleFooter">
                <span className="muted">Class:</span> <code>.styleCard</code>
              </div>
            </div>

            {/* 2) Conditional class box */}
            <div className={isNeon ? "styleCard highlightNeon" : "styleCard highlightCalm"}>
              <div className="styleBadge">Conditional Class</div>
              <h3 className="styleTitle">Class changes by state</h3>
              <p className="styleDesc">
                When you toggle theme, this card changes className based on state.
              </p>

              <div className="styleFooter">
                <span className="muted">Class:</span>{" "}
                <code>{isNeon ? ".highlightNeon" : ".highlightCalm"}</code>
              </div>
            </div>

            {/* 3) Inline styles box */}
            <div style={inlineBoxStyle}>
              <div className="styleBadge">Inline Style</div>
              <h3 className="styleTitle">Style object in JSX</h3>
              <p className="styleDesc">
                This box is styled using a JS object. Useful for dynamic styles.
              </p>

              <div className="styleFooter">
                <span className="muted">Style:</span> <code>{`{ background: ... }`}</code>
              </div>
            </div>
          </div>

          <div className="styleNote">
            <b>Tip:</b> Most real projects use global CSS or CSS Modules + conditional classes for variants.
          </div>
        </div>
      </div>
    </>
  );
}

export default StylingDemo;