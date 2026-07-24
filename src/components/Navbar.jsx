import React from 'react'
import App from '../App'
import { Link } from 'react-router-dom'
function Navbar() {
    const [firstLink,SetFirstLink] = useState("")
    if (role === "Admin") {
        SetFirstLink(<Link to="/pages/admin/Management">Management</Link>)
    }
  return (
    <div>
      <Link to="/pages" style={{ textDecoration: "none", color: "inherit"}}>
        Management
      </Link>
      {firstLink}
    </div>
  )
}

export default Navbar