import { useState } from "react";
import "./App.css";
import Table from "./components/Table/Table.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="w-10/12 mx-auto py-8">
      <Table />
    </div>
  );
}

export default App;
