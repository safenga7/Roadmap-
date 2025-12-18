import { useState } from "react";
import Navbar from "../components/Navbar";

function RenderingDemo() {
  const [mode, setMode] = useState("loading"); // loading | empty | content

  const data = [
    { id: 1, title: "UI State: Loading", desc: "Show skeleton/loader while fetching data." },
    { id: 2, title: "UI State: Empty", desc: "Show friendly message when there is no data." },
    { id: 3, title: "UI State: Content", desc: "Render the real UI once data is ready." }
  ];

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="renderWrap">
          <div className="renderHeader">
            <div>
              <h1 className="pageTitle">Conditional Rendering</h1>
              <p className="pageSub">
                Switch between UI states: <b>Loading</b>, <b>Empty</b>, and <b>Content</b>.
              </p>
            </div>

            <div className="renderSwitch">
              <button
                className={mode === "loading" ? "chip active" : "chip"}
                onClick={() => setMode("loading")}
              >
                Loading
              </button>

              <button
                className={mode === "empty" ? "chip active" : "chip"}
                onClick={() => setMode("empty")}
              >
                Empty
              </button>

              <button
                className={mode === "content" ? "chip active" : "chip"}
                onClick={() => setMode("content")}
              >
                Content
              </button>
            </div>
          </div>

          <div className="renderStage">
            {/* ✅ Loading */}
            {mode === "loading" && (
              <div className="loadingBox">
                <div className="spinner" />
                <div>
                  <h3 className="stageTitle">Loading…</h3>
                  <p className="stageText">Please wait, preparing content.</p>
                </div>
              </div>
            )}

            {/* ✅ Empty */}
            {mode === "empty" && (
              <div className="emptyBox">
                <div className="emoji">📭</div>
                <h3 className="stageTitle">No data found</h3>
                <p className="stageText">Try adding items or changing filters.</p>
              </div>
            )}

            {/* ✅ Content */}
            {mode === "content" && (
              <div className="contentGrid">
                {data.map(function (x) {
                  return (
                    <div className="miniCard" key={x.id}>
                      <h3 className="miniTitle">{x.title}</h3>
                      <p className="miniDesc">{x.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="renderNote">
            <b>Note:</b> This is how real apps work: show loading first → then empty or content.
          </div>
        </div>
      </div>
    </>
  );
}

export default RenderingDemo;