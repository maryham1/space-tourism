import { lazy, Suspense } from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import PageNotFound from "./pages/PageNotFound";
import Spinner from "./components/Spinner";
import { ComponetContextProvider } from "./context/ComponentContext";

const Home = lazy(() => import("./pages/Home"));
const Crew = lazy(() => import("./pages/Crew"));
const Destination = lazy(() => import("./pages/Destination"));
const Technology = lazy(() => import("./pages/Technology"));

function App() {
  return (
    <ComponetContextProvider>
      <BrowserRouter>
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="crew" element={<Crew />} />
            <Route path="destination" element={<Destination />} />

            <Route path="technology" element={<Technology />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ComponetContextProvider>
  );
}

export default App;
