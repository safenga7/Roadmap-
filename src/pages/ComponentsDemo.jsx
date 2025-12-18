import { useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

function ComponentsDemo() {
  const [title, setTitle] = useState("Reusable Component");
  const [desc, setDesc] = useState("Change the inputs to see props updating live.");
  const [status, setStatus] = useState("In Progress");

  function cycleStatus() {
    if (status === "Not Started") setStatus("In Progress");
    else if (status === "In Progress") setStatus("Done");
    else setStatus("Not Started");
  }

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="split">
          {/* Left: Controls */}
          <div className="panel">
            <h1 className="pageTitle">Props Playground</h1>
            <p className="pageSub">
              Edit values here and the Card updates instantly. This is props + state in action.
            </p>

            <div className="form">
              <label className="label">Title</label>
              <input
                className="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter card title..."
              />

              <label className="label">Description</label>
              <textarea
                className="input"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Enter card description..."
                rows="4"
              />

              <label className="label">Status</label>
              <div className="row">
                <span className="pill">{status}</span>
                <button className="btn btn-primary" onClick={cycleStatus}>
                  Cycle Status
                </button>
              </div>

              <div className="hint">
                ✅ Props are passed from parent → child, and children can be rendered inside components.
              </div>
            </div>
          </div>

          {/* Right: Live Preview */}
          <div className="panel">
            <h2 className="panelTitle">Live Preview</h2>

            <Card
              title={title}
              desc={desc}
              status={status}
              route="/components"
              onToggleStatus={cycleStatus}
            >
              {/* ✅ children example */}
              <div className="childBox">
                <strong>children:</strong> this content is injected inside the Card component.
              </div>
            </Card>

            {/* ✅ conditional rendering example */}
            {title.length === 0 && (
              <div className="warn">
                Title is empty. Add a title to see the card header properly.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ComponentsDemo;