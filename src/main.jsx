import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./style.css";
import { Provider } from "./store";
import Layout from "./components/Layout";
import { Missing } from "./components/UI";
import Home from "./pages/Home";
import { Courses, Subject, Library, Player } from "./pages/Catalog";
import { Live, Room } from "./pages/Live";
import Forms from "./pages/Forms";
// Charts load only when a student opens a test, dashboard or business plan.
const TestList = lazy(() =>
  import("./pages/Tests").then((m) => ({ default: m.TestList })),
);
const Exam = lazy(() =>
  import("./pages/Tests").then((m) => ({ default: m.Exam })),
);
const Result = lazy(() =>
  import("./pages/Tests").then((m) => ({ default: m.Result })),
);
const Dashboard = lazy(() => import("./pages/Dashboard"));
const About = lazy(() => import("./pages/About"));
function App() {
  const { pathname } = useLocation();
  return (
    <Layout>
      <motion.div
        key={pathname}
        initial={{ opacity: 0.75 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.16 }}
      >
        <Suspense
          fallback={
            <div role="status" className="wrap section skeleton">
              Loading your study space…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:level/:id" element={<Subject />} />
            <Route path="/live" element={<Live />} />
            <Route path="/room/:id" element={<Room />} />
            <Route path="/lectures" element={<Library />} />
            <Route path="/lectures/:id" element={<Player />} />
            <Route path="/notes" element={<Library resources />} />
            <Route path="/tests" element={<TestList />} />
            <Route path="/tests/:id" element={<Exam />} />
            <Route path="/results/:key" element={<Result />} />
            <Route path="/tutoring" element={<Forms tutor />} />
            <Route path="/book" element={<Forms />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Missing />} />
          </Routes>
        </Suspense>
      </motion.div>
    </Layout>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <MotionConfig reducedMotion="user">
      <Provider>
        <App />
      </Provider>
    </MotionConfig>
  </BrowserRouter>,
);
