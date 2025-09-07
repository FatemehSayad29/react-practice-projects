import Tab from "./Tabed";
import Box from "./ContentBox";
import Button from "./Button";
import { useState } from "react";

const contents = [
  {
    summary: "React is a library for building UIs",
    details:
      "Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    summary: "State management is like giving state a home",
    details:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    summary: "We can think of props as the component API",
    details:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(1);
  return (
    <div className="container justify-center flex items-center mt-24">
      <div>
        <div className="flex gap-4">
          {contents.map((_, index) => (
            <Tab
              key={index}
              num={index + 1}
              onClick={setActiveTab}
              activeTab={activeTab}
            />
          ))}
        </div>
        <Box item={contents.at(activeTab-1)}>
          <Button title="Undo" />
          <Button title="Undo in 2s" />
        </Box>
      </div>
    </div>
  );
}
