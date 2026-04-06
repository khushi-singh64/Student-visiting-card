import './StudentCard.css'

function StudentCard({ student }) {
  const handleLearnMore = () => {
    alert(`Learn more about ${student.name}`)
  }

  return (
    <div className="student-card">
      <div className="card-image-container">
        <img src={student.image} alt={student.name} className="student-image" />
      </div>
      <h3 className="student-name">{student.name}</h3>
      <p className="student-title">{student.title}</p>
      <p className="student-email">Email: {student.email}</p>
      <p className="student-phone">Phone: {student.phone}</p>
      <button className="learn-more-btn" onClick={handleLearnMore}>
        Learn more..
      </button>
    </div>
  )
}

export default StudentCard
