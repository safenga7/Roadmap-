import { useState } from "react";
import Navbar from "../components/Navbar";

function ListsDemo() {
  const [items, setItems] = useState(["React", "Props", "useState"]);
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  function addItem() {
    const value = input.trim();
    if (value.length === 0) return;

    // add to top (newest first)
    setItems([value, ...items]);
    setInput("");
  }

  function removeItem(index) {
    const updated = items.filter(function (_, i) {
      return i !== index;
    });
    setItems(updated);
  }

  // search filter
  const filtered = items.filter(function (it) {
    return it.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="listLayout">
          <div className="listPanel">
            <div className="listHeader">
              <div>
                <h1 className="pageTitle">Lists & Keys</h1>
                <p className="pageSub">
                  Add items, search, and remove. Rendered using <b>map</b> with keys.
                </p>
              </div>

              <div className="countPill">
                Total: <b>{items.length}</b>
              </div>
            </div>

            <div className="listControls">
              <input
                className="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Add new item..."
              />

              <button className="btn btn-primary" onClick={addItem}>
                Add
              </button>
            </div>

            <div className="listControls">
              <input
                className="input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
              />
              <button className="btn btn-ghost" onClick={() => setQuery("")} disabled={query.length === 0}>
                Clear
              </button>
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
              <div className="empty">
                <h3>No results</h3>
                <p>Try a different search keyword.</p>
              </div>
            )}

            <ul className="list">
              {filtered.map(function (item, index) {
                return (
                  <li className="listItem" key={item + index}>
                    <span className="listText">{item}</span>

                    <button className="btn btn-ghost" onClick={() => removeItem(index)}>
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="listSide">
            <h2 className="panelTitle">What this proves</h2>

            <ul className="bullets">
              <li>
                <b>useState with arrays:</b> adding/removing updates UI.
              </li>
              <li>
                <b>map:</b> list renders from data, not hard-coded HTML.
              </li>
              <li>
                <b>keys:</b> each item needs a stable key for React rendering.
              </li>
              <li>
                <b>immutable updates:</b> we create new arrays, not modify old ones.
              </li>
              <li>
                <b>conditional rendering:</b> empty state when no results.
              </li>
            </ul>

            <div className="tinyHint">
              Pro tip: avoid mutating arrays directly; use <code>filter</code> / <code>map</code> / spread.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ListsDemo;