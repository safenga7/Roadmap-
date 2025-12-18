import Navbar from "../components/Navbar";
import { Link, useParams } from "react-router-dom";

function RouterDemo() {
  const topics = [
    { id: 1, title: "Components & JSX" },
    { id: 2, title: "State & useState" },
    { id: 3, title: "Lists & Keys" },
    { id: 4, title: "Conditional Rendering" },
    { id: 5, title: "Styling" }
  ];

  const params = useParams();
  const id = params.id;

  const selected = topics.find(function (t) {
    return String(t.id) === String(id);
  });

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="routerWrap">
          <div className="routerHeader">
            <div>
              <h1 className="pageTitle">Router Playground</h1>
              <p className="pageSub">Click any topic to open a dynamic route: /router/:id</p>
            </div>

            <div className="routerHeaderActions">
              {id && (
                <Link to="/router" className="btn btn-ghost">
                  Back
                </Link>
              )}
            </div>
          </div>

          <div className="routerBody">
            {/* Left: Topics */}
            <div className="routerList">
              <h2 className="routerSectionTitle">Topics</h2>

              <div className="routerGrid">
                {topics.map(function (t) {
                  const isActive = String(t.id) === String(id);

                  return (
                    <div className={isActive ? "routerCard routerCard-active" : "routerCard"} key={t.id}>
                      <div className="routerCardTop">
                        <h3 className="routerTitle">{t.title}</h3>
                        <span className={isActive ? "routerPill active" : "routerPill"}>
                          /router/{t.id}
                        </span>
                      </div>

                      <div className="routerCardActions">
                        <Link to={`/router/${t.id}`} className="btn btn-primary">
                          Open
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Details */}
            <div className="routerPanel">
              <h2 className="routerSectionTitle">Details</h2>

              {!id && (
                <div className="routerHint">
                  <h3 className="routerH3">No topic selected</h3>
                  <p className="routerP">Pick a topic on the left to open a dynamic route.</p>
                  <p className="routerP">
                    Tip: try opening <code>/router/1</code> directly from the URL.
                  </p>
                </div>
              )}

              {id && (
                <div className="routerDetails">
                  <h3 className="routerH3">Selected Topic</h3>

                  {selected ? (
                    <>
                      <div className="routerKV">
                        <span className="routerK">ID</span>
                        <span className="routerV">{selected.id}</span>
                      </div>
                      <div className="routerKV">
                        <span className="routerK">Title</span>
                        <span className="routerV">{selected.title}</span>
                      </div>

                      <div className="routerCallout">
                        This panel is rendered using <code>useParams()</code> and updates when the URL changes.
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="routerP">No topic matches ID: {id}</p>
                      <p className="routerP">Try 1–5.</p>
                    </>
                  )}
                </div>
              )}

              <div className="routerFooterNote">
                <b>Why this matters:</b> UIs should be URL-driven. Refreshing the page keeps the selected state.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default RouterDemo;