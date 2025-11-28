import React, { useReducer } from "react";

const initialStudents = [
  { id: 1, name: "Arun", status: "Not Marked" },
  { id: 2, name: "Kiran", status: "Not Marked" },
  { id: 3, name: "Divya", status: "Not Marked" }
];

function attendanceReducer(state, action) {
  switch (action.type) {
    case "PRESENT":
      return state.map(s =>
        s.id === action.payload ? { ...s, status: "Present" } : s
      );

    case "ABSENT":
      return state.map(s =>
        s.id === action.payload ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return state.map(s => ({ ...s, status: "Not Marked" }));

    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  return (
    <div className="container">
      <h2>Attendance Manager</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Mark</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.status}</td>
              <td>
                <button onClick={() => dispatch({ type: "PRESENT", payload: student.id })}>
                  Present
                </button>
                <button onClick={() => dispatch({ type: "ABSENT", payload: student.id })}>
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="reset-btn" onClick={() => dispatch({ type: "RESET" })}>
        Reset All
      </button>
    </div>
  );
}
