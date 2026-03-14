import { useState } from 'react'

const initialStudents = []

const emptyStudent = {
  id: '',
  name: '',
  course: '',
}

function StudentManager() {
  const [students, setStudents] = useState(initialStudents)
  const [newStudent, setNewStudent] = useState(emptyStudent)

  const handleChange = (event) => {
    const { name, value } = event.target
    setNewStudent((currentStudent) => ({
      ...currentStudent,
      [name]: value,
    }))
  }

  const handleAddStudent = () => {
    const trimmedStudent = {
      id: newStudent.id.trim(),
      name: newStudent.name.trim(),
      course: newStudent.course.trim(),
    }

    if (!trimmedStudent.id || !trimmedStudent.name || !trimmedStudent.course) {
      return
    }

    setStudents((currentStudents) => [...currentStudents, trimmedStudent])
    setNewStudent(emptyStudent)
  }

  const handleDeleteStudent = (studentId) => {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    )
  }

  return (
    <main className="student-manager">
      <section className="panel">
        <p className="eyebrow">Skill 10</p>
        <h1>Student Manager</h1>
        <div className="form-grid">
          <label>
            Student ID
            <input
              type="text"
              name="id"
              placeholder="Enter ID"
              value={newStudent.id}
              onChange={handleChange}
            />
          </label>

          <label>
            Name
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={newStudent.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Course
            <input
              type="text"
              name="course"
              placeholder="Enter course"
              value={newStudent.course}
              onChange={handleChange}
            />
          </label>
        </div>

        <button className="primary-button" type="button" onClick={handleAddStudent}>
          Add Student
        </button>
      </section>

      <section className="panel">
        <div className="table-header">
          <h2>Student List</h2>
          <span>{students.length} records</span>
        </div>

        {students.length === 0 ? (
          <p className="empty-state">No students available</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.course}</td>
                    <td>
                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => handleDeleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

export default StudentManager
