import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../components/Home";
import Experience from "../components/Experience";

// Важчі сторінки вантажимо окремо, щоб головний бандл лишався малим.
const ToolSnap = lazy(() => import("../components/ToolSnap"));
const TodoContainer = lazy(() => import("../components/TodoContainer"));

export default function AppRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/toolsnap" element={<ToolSnap />} />
        {/* Лабораторна сторінка лишається доступною за адресою, але прибрана з навігації. */}
        <Route path="/todo-list" element={<TodoContainer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
