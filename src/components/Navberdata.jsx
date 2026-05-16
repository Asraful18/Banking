import React from 'react'
import { Link } from 'react-router-dom';
import { Navbar, Nav, NavDropdown } from 'react-bootstrap';

const Navberdata = () => {
  return (
    <Navbar bg="white" expand="lg" className='navbar-item'>
      <Navbar.Brand className='text-secondary'>
        <i className='fas fa-building'></i> Banking
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" className='toggle bg-warning' />
      <Navbar.Collapse id="main-nav">
        <Nav className='nav-main ms-auto text-light'>
          <Link className='nav-link text-secondary' to="/home">Home</Link>
          <Link className='nav-link text-secondary' to="/about">About</Link>
          <NavDropdown title="Services" id="services-dropdown" className="bg-white">
            <NavDropdown title='Loan' id="loan-dropdown" className='nav-link text-secondary bg-white'>
              <NavDropdown.Item as={Link} to="/personelloan">Personal Loan</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/homeloan">Home Loan</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/carloan">Car Loan</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Account" id="account-dropdown" className='nav-link text-secondary bg-white'>
              <NavDropdown.Item as={Link} to="/businesspage">Business Account</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/fixedpage">Fixed Account</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/savingspage">Savings Account</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown.Item as={Link} to="/cardpage">Card</NavDropdown.Item>
          </NavDropdown>
          <Link className='nav-link text-secondary' to="/team">Team</Link>
          <Link className='nav-link text-secondary' to="/contact">Contact</Link>
          <Link className='nav-link text-secondary' to='/profile'>
            <i className='fas fa-user-circle'></i>
          </Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default Navberdata
