import React from "react";
import { renderToString } from "react-dom/server";

function Welcome({ name }) {
  return React.createElement("h1", null, `Hello, ${name}! Welcome to React.`);
}

function LessonCard({ title, description }) {
  return React.createElement(
    "div",
    {
      style: {
        border: "1px solid #ccc",
        padding: "12px",
        borderRadius: "8px",
        marginTop: "12px",
        fontFamily: "Arial, sans-serif"
      }
    },
    React.createElement("h2", null, title),
    React.createElement("p", null, description)
  );
}

function App() {
  return React.createElement(
    "div",
    null,
    React.createElement(Welcome, { name: "Lucky" }),
    React.createElement(LessonCard, {
      title: "Lesson 1: Components",
      description:
        "Components are reusable functions that return React elements."
    })
  );
}

const html = renderToString(React.createElement(App));

console.log("Rendered HTML:\n");
console.log(html);
