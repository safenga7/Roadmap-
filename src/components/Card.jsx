import { NavLink } from "react-router-dom";

function Card(props) {
  return (
    <div className="topicCard">
      <div className="topicHeader">
        <h3 className="topicTitle">{props.title}</h3>

        <span className={"badge badge-" + props.status.replace(" ", "").toLowerCase()}>
          {props.status}
        </span>
      </div>

      <p className="topicDesc">{props.desc}</p>

      {/* ✅ لو في children اعرضه */}
      {props.children && <div className="topicExtra">{props.children}</div>}

      <div className="topicFooter">
        <NavLink className="btn btn-primary" to={props.route}>
          Open
        </NavLink>

        <button className="btn btn-ghost" onClick={props.onToggleStatus}>
          Change Status
        </button>
      </div>
    </div>
  );
}

export default Card;