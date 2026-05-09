import { useState } from "react";

function StatusBar() {
  const [focus, setFocus] = useState("");

  return (
    <div className="card">
      <h2>Current Focus</h2>

      <input
        type="text"
        placeholder="Type your focus..."
        value={focus}
        onChange={(e) => setFocus(e.target.value)}
      />

      <p>{focus}</p>
    </div>
  );
}

export default StatusBar;
