import { useState } from "react";
import type { ChangeEvent } from "react";
import type { Student } from "./types";
import StudentCard from "./components/StudentCard";

function App() {
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      name: "Arun Kumar",
      course: "Computer Science",
    },
    {
      id: 2,
      name: "Priya",
      course: "Information Technology",
    },
  ]);

  const [name, setName] = useState<string>("");

  function handleNameChange(
    event: ChangeEvent<HTMLInputElement>
  ): void {
    setName(event.target.value);
  }

  function addStudent(): void {
    if (!name.trim()) {
      alert("Please enter a student name.");
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      name: name.trim(),
      course: "Computer Science",
    };

    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent,
    ]);

    setName("");
  }

  function deleteStudent(id: number): void {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
  }

  return (
    <div>
      <h1>Student Management</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={handleNameChange}
      />

      <button onClick={addStudent}>Add Student</button>

      <h2>Total Students: {students.length}</h2>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onDelete={deleteStudent}
        />
      ))}
    </div>
  );
}

export default App;