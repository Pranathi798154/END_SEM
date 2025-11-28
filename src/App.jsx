import React, { useReducer } from "react";

const initialState = [
  { id: 1, name: "Pranathi", status: "" },
  { id: 2, name: "Rohit", status: "" },
  { id: 3, name: "Akhil", status: "" },
  { id: 4, name: "Sneha", status: "" },
];

const attendanceReducer = (state, action) => {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.payload
          ? { ...student, status: "Present" }
          : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.payload
          ? { ...student, status: "Absent" }
          : student
      );

    case "RESET":
      return state.map((student) => ({ ...student, status: "" }));

    default:
      return state;
  }
};

function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialState);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Classroom Attendance App</h2>

      <h3>Student List</h3>
      {students.map((student) => (
        <div
          key={student.id}
          style={{
            marginBottom: "10px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <strong>{student.name}</strong>

          <button
            onClick={() =>
              dispatch({ type: "MARK_PRESENT", payload: student.id })
            }
            style={{
              backgroundColor: "green",
              padding: "5px",
              color: "white",
              border: "none",
            }}
          >
            Present
          </button>

          <button
            onClick={() =>
              dispatch({ type: "MARK_ABSENT", payload: student.id })
            }
            style={{
              backgroundColor: "red",
              padding: "5px",
              color: "white",
              border: "none",
            }}
          >
            Absent
          </button>

          <span style={{ marginLeft: "20px" }}>
            {student.status
              ? `Status: ${student.status}`
              : "Status: Not Marked"}
          </span>
        </div>
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{
          marginTop: "20px",
          backgroundColor: "blue",
          color: "white",
          padding: "8px",
          border: "none",
        }}
      >
        Reset Attendance
      </button>

      <h3 style={{ marginTop: "30px" }}>Final Attendance Table</h3>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "60%" }}
      >
        <thead style={{ background: "#ddd" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.status || "Not Marked"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
