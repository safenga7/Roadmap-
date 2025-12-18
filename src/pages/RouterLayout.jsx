import { Outlet } from "react-router-dom";

function RouterLayout() {
  return (
    <div className="routerLayout">
      <h1 className="pageTitle">Router Playground</h1>
      <p className="pageSub">
        Demonstrating nested routes, dynamic params, and 404 handling.
      </p>

      <Outlet />
    </div>
  );
}

export default RouterLayout;