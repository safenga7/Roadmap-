import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import { topics as initialTopics } from "../data/topics";

const STORAGE_KEY = "rrt_progress_v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveProgress(mapObj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mapObj));
  } catch (e) {}
}

function Home() {
  const [topics, setTopics] = useState(function () {
    const saved = loadProgress();

    return initialTopics.map(function (t) {
      const baseStatus = t.status || "Not Started";
      const savedStatus = saved[t.id];

      return {
        ...t,
        status: savedStatus ? savedStatus : baseStatus
      };
    });
  });
  const [filter, setFilter] = useState("All");

  useEffect(
    function () {
      const mapObj = {};

      topics.forEach(function (t) {
        mapObj[t.id] = t.status;
      });

      saveProgress(mapObj);
    },
    [topics]
  );

  function toggleStatus(id) {
    setTopics(function (prev) {
      return prev.map(function (t) {
        if (t.id !== id) return t;

        if (t.status === "Not Started") return { ...t, status: "In Progress" };
        if (t.status === "In Progress") return { ...t, status: "Done" };
        return { ...t, status: "Not Started" };
      });
    });
  }

  function resetProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}

    setTopics(
      initialTopics.map(function (t) {
        return { ...t, status: t.status || "Not Started" };
      })
    );

    setFilter("All");
  }

  const filteredTopics = topics.filter(function (t) {
    if (filter === "All") return true;
    return t.status === filter;
  });

  const doneCount = topics.filter(function (t) {
    return t.status === "Done";
  }).length;

  const progress = Math.round((doneCount / topics.length) * 100);

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="hero">
          <div>
            <h1 className="heroTitle">React Roadmap Tracker</h1>
            <p className="heroSub">
              Multi-page project covering core roadmap items using props, state, lists, and routing.
            </p>
          </div>

          <div className="progressBox">
            <div className="progressTop">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="progressBar">
              <div className="progressFill" style={{ width: progress + "%" }} />
            </div>
            <p className="progressHint">{doneCount} of {topics.length} topics completed</p>
          </div>
        </div>

        <div className="filters">
          <button className={filter === "All" ? "chip active" : "chip"} onClick={() => setFilter("All")}>All</button>
          <button className={filter === "Not Started" ? "chip active" : "chip"} onClick={() => setFilter("Not Started")}>Not Started</button>
          <button className={filter === "In Progress" ? "chip active" : "chip"} onClick={() => setFilter("In Progress")}>In Progress</button>
          <button className={filter === "Done" ? "chip active" : "chip"} onClick={() => setFilter("Done")}>Done</button>
          <button className="chip" onClick={resetProgress}>
            Reset
          </button>
        </div>

        {filteredTopics.length === 0 && (
          <div className="empty">
            <h3>No items found</h3>
            <p>Try changing the filter.</p>
          </div>
        )}

        <div className="grid">
          {filteredTopics.map(function (t) {
            return (
              <Card
                key={t.id}
                title={t.title}
                desc={"Click Open to see the demo page for: " + t.title}
                status={t.status}
                route={t.route}
                onToggleStatus={() => toggleStatus(t.id)}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Home;