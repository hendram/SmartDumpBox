import React from "react";
import SmartDumpBox from "./components/SmartDumpBox";

export default function App({ items = [] }) {
 
  return (
    <div>
      <SmartDumpBox items={items} />
    </div>
  );
}
