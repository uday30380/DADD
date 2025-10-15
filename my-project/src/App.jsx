import React, { useState } from "react";
import "./App.css";

function App() {
  const students = ["Alice", "Bob", "Charlie", "David", "Eva"];
  const [presentCount, setPresentCount] = useState(0);
  const [attendance, setAttendance] = useState(
    Array(students.length).fill(false)
  );

  const handleCheckboxChange = (index) => {
    const updatedAttendance = [...attendance];
    updatedAttendance[index] = !updatedAttendance[index];
    setAttendance(updatedAttendance);
    setPresentCount(updatedAttendance.filter(Boolean).length);
  };

  return (
    <div className="container">
      <h1>🎓 Attendance Tracker</h1>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={attendance[index]}
                onChange={() => handleCheckboxChange(index)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <h2>Total Present: {presentCount}</h2>
    </div>
  );
}

export default App;