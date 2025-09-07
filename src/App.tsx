import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { ColorPalette } from "./CustomComponents/ColorPalette";
import { colors } from "./assets/ColorsObject";
import Home from "./CustomComponents/Home";

// Flatten nested colors to key-value pairs for CSS variables
const flattenColors = Object.entries(colors).reduce((acc, [category, group]) => {
  Object.entries(group).forEach(([name, value]) => {
    acc[name] = value;
  });
  return acc;
}, {} as Record<string, string>);





export default function App() {
  // Generate CSS variable string
  const cssVars = Object.entries(flattenColors)
    .map(([name, value]) => `--color-${name}: ${value};`)
    .join("\n");

  return (
    <>
      {/* Inject CSS variables globally */}
      <style>{`:root { ${cssVars} }`}</style>

      <div className="p-6">
        {/* Navigation */}
        <nav className="mb-6 space-x-4">
          <Link to="/" className="text-blue-500 font-semibold">
            Home
          </Link>
          <Link to="/colors" className="text-blue-500 font-semibold">
            Color Palette
          </Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
            <Home/>
            }
          />
          <Route path="/colors" element={<ColorPalette />} />
        </Routes>
      </div>
    </>
  );
}
