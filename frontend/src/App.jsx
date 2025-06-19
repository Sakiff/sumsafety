import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Root from "./pages/Root";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Root />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
};

export default App;
