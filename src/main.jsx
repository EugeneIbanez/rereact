import { createRoot } from "react-dom/client";

const rootElement = document.getElementById("root");

const reactRoot = createRoot(rootElement);

reactRoot.render(
  <ul style={{ color: "red" }} className="classSic">
    {[1, 2, 3, 4, 5].map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
