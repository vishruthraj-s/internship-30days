import type { Student } from "../types";

interface Props {
  student: Student;
  onDelete: (id: number) => void;
}

export default function StudentCard({ student, onDelete }: Props) {
  return (
    <div>
      <h3>{student.name}</h3>
      <p>{student.course}</p>

      <button onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </div>
  );
}