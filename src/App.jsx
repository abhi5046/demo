
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { RegistrationForm } from './registrationForm'

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/register">Registration</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<h1>Welcome to Home Page</h1>} />
          <Route path="/register" element={<RegistrationForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
