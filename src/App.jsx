import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ComponentsDemo from "./pages/ComponentsDemo";
import StateDemo from "./pages/StateDemo";
import ListsDemo from "./pages/ListsDemo";
import RenderingDemo from "./pages/RenderingDemo";
import StylingDemo from "./pages/StylingDemo";
import RouterDemo from "./pages/RouterDemo";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/components" element={<ComponentsDemo />} />
      <Route path="/state" element={<StateDemo />} />
      <Route path="/lists" element={<ListsDemo />} />
      <Route path="/rendering" element={<RenderingDemo />} />
      <Route path="/styling" element={<StylingDemo />} />
      <Route path="/router" element={<RouterDemo />} />
      <Route path="/router/:id" element={<RouterDemo />} />

      <Route path="*" element={<h2 style={{ padding: 20 }}>404 - Not Found</h2>} />
    </Routes>
  );
}

export default App;