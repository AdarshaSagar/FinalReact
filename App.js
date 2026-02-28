const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hello World from from children1"),
    React.createElement("h1", {}, "Hello World from from children2"),
  ]),

  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Hello World from from children3"),
    React.createElement("h1", {}, "Hello World from from children4"),
  ]),
]);

const heading = React.createElement(
  "h1",
  { id: "heading", className: "head" },
  "Hello World from react",
);
console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
