
import { Home } from '../Home/Home';
import { NavLink } from 'react-router-dom';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg body-bg">
      <div className="container-fluid">
        <Link className="navbar-brand text-secondary" to="#">EduGlobal</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className='nav-link active text-light' aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item dropdown">
              <Link className="nav-link dropdown-toggle text-light" to="/courses" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                Courses
              </Link>
              <div className="dropdown-menu text-light" aria-labelledby="navbarDropdown">
                <Link className="dropdown-item" to="/htmlcourse">HTML</Link>
                <Link className="dropdown-item" to="/csscourse">Css</Link>
                <Link className="dropdown-item" to="/javascriptcourse">Javascript</Link>
                <Link className="dropdown-item" to="reactcourse">React</Link>
              </div>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/practice">Practice</Link>
            </li>
          </ul>
        </div>
        <form className="d-flex justify-content-end">
          <Link to='/login'>
            <button type="button" className="btn btn-outline-secondary m-3">Login</button>
          </Link>
          <button type="button" className="btn btn-outline-secondary m-3">Sign Up</button>
        </form>
      </div>
    </nav>
  )
}