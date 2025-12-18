import { useParams } from "react-router-dom";

function RouterTopic() {
  const { id } = useParams();

  return (
    <div className="routerDetails">
      <h2>Topic ID: {id}</h2>
      <p>
        This page is rendered using <b>useParams()</b>.
      </p>
    </div>
  );
}

export default RouterTopic;