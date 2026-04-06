import { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import StudentCard from './StudentCard'
import './App.css'

function App() {
  const [showStudents, setShowStudents] = useState(false)

  const students = [
   
    
     {
      id: 1,
      name: 'Khushi Vijay Singh',
      title: 'Web Development Student',
      email: 'khushisingh55@gmail.com',
      phone: '+91 8668912345',
      image: '/src/assets/Khushi.jpeg'
    },
    {
      id: 2,
      name: 'Komal Singh ',
      title: 'Computer Science Student',
      email: 'komalsingh8906@gmail.com',
      phone: '+91 9305935440',
      image: '/src/assets/Komal_Singh.jpeg'
    },
    
    {
      id: 3,
      name: 'Ashutosh Kumar',
      title: 'Software Engineering Student',
      email: 'integralashutosh@gmail.com',
      phone: '+91 7052709118',
      image: '/src/assets/Ashutosh_Kumar.jpg'
    },
    {
      id: 4,
      name: 'Ayush Mishra',
      title: 'Data Science Student',
      email: 'ayushmishra@gmail.com',
      phone: '+91 7800972122',
      image: '/src/assets/Ayush.jpeg'
    },
  ]

  return (
    <>
      <Header />
      <main className="app-container">
        <section className="content">
          <h2>Welcome to Student Management System</h2>
          <p>Manage and track student information efficiently.</p>
          <button 
            className="view-students-btn"
            onClick={() => setShowStudents(!showStudents)}
          >
            {showStudents ? 'Hide Students' : 'View Students'}
          </button>
        </section>

        {showStudents && (
          <section className="students-grid">
            {students.map(student => (
              <StudentCard key={student.id} student={student} />
            ))}
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
