import { useState } from "react";
import Navbar from "../components/Navbar";

function StateDemo() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  // ✅ Derived state (مش state جديدة)
  const isEven = count % 2 === 0;
  const isWinner = count === 10;
  return (
    <>
      <Navbar />

      <div className="page">
        <div className="stateWrap">
          <div className="stateCard">
            <div className="stateTop">
              <h1 className="pageTitle">useState Challenge</h1>
              <p className="pageSub">
                Reach <b>10</b> to win. Count can’t go below <b>0</b>.
              </p>
            </div>

            <div className="counterBox">
              <div className="counterNumber">{count}</div>

              <div className="counterMeta">
                <span className={isEven ? "tag tag-even" : "tag tag-odd"}>
                  {isEven ? "Even" : "Odd"}
                </span>

                {count === 0 && <span className="tag tag-min">Min: 0</span>}
                {isWinner && <span className="tag tag-win">Winner 🎉</span>}
              </div>
            </div>

            <div className="counterBtns">
              <button
                className="btn btn-ghost"
                onClick={decrease}
                disabled={count === 0}
              >
                - Decrease
              </button>

              <button
                className="btn btn-primary"
                onClick={increase}
                disabled={isWinner}
              >
                + Increase
              </button>

              <button className="btn btn-ghost" onClick={reset}>
                Reset
              </button>
            </div>

            {/* ✅ Conditional Rendering messages */}
            {count === 0 && (
              <div className="msg msg-info">
                Start increasing the number to see state changes.
              </div>
            )}

            {count > 0 && count < 10 && (
              <div className="msg msg-warn">
                Keep going… you need {10 - count} more to win.
              </div>
            )}

            {isWinner && (
              <div className="msg msg-success">
                You reached {count}! Great job — state updated correctly ✅
              </div>
            )}
          </div>

          <div className="stateSide">
            <h2 className="panelTitle">What this proves</h2>

            <ul className="bullets">
              <li>
                <b>useState:</b> UI updates when <code>count</code> changes.
              </li>
              <li>
                <b>Derived state:</b> <code>isEven</code> and{" "}
                <code>isWinner</code> are calculated, not stored.
              </li>
              <li>
                <b>Conditional rendering:</b> different messages based on count.
              </li>
              <li>
                <b>Events:</b> onClick triggers state updates.
              </li>
            </ul>

            <div className="tinyHint">
              Tip: derived values should be computed from state, not duplicated
              in state.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default StateDemo;
