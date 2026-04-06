import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About</h3>
            <p>Student List Management System</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: integralkhushi@gmail.com</p>
            <p>Phone: +91 7052709118</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Student Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
