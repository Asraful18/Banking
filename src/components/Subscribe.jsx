import React from 'react'
import { Link } from 'react-router-dom';
import { Nav, Form, Button, NavDropdown } from 'react-bootstrap';

const Subscribe = () => {
  return (
    <div className='subscribe'>
      <div className='quick-links'>
        <ul className='text-secondary'>
          <h6 className='text-secondary'>Quick Links</h6>
          <li><Link className='nav-link text-secondary' to="/home"><i className='fas fa-angle-right'></i> Home</Link></li>
          <li><Link className='nav-link text-secondary' to="/about"><i className='fas fa-angle-right'></i> About</Link></li>
          <li>
            <NavDropdown title="Services" id="footer-services" className="bg-white">
              <NavDropdown title='Loan' id="footer-loan" className='nav-link text-secondary bg-white'>
                <NavDropdown.Item as={Link} to="/personelloan">Personal Loan</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/homeloan">Home Loan</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/carloan">Car Loan</NavDropdown.Item>
              </NavDropdown>
              <NavDropdown title="Account" id="footer-account" className='nav-link text-secondary bg-white'>
                <NavDropdown.Item as={Link} to="/businesspage">Business Account</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/fixedpage">Fixed Account</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/savingspage">Savings Account</NavDropdown.Item>
              </NavDropdown>
              <NavDropdown.Item as={Link} to="/cardpage">Card</NavDropdown.Item>
            </NavDropdown>
          </li>
          <li><Link className='nav-link text-secondary' to="/contact"><i className='fas fa-angle-right'></i> Contact</Link></li>
        </ul>
      </div>

      <div className='email-form'>
        <h6 className='text-secondary'>Newsletter</h6>
        <Form.Group>
          <Form.Control type='email' required className='input' placeholder='Enter Your Email' />
        </Form.Group>
        <Button variant='danger'>Subscribe</Button>
      </div>

      <div className='quick-links'>
        <ul className='text-secondary'>
          <h6 className='text-secondary'>Follow Us</h6>
          <li><i className='fab fa-youtube'></i> Youtube</li>
          <li><i className='fab fa-whatsapp'></i> Whatsapp</li>
          <li><i className='fab fa-instagram'></i> Instagram</li>
          <li><i className='fab fa-linkedin'></i> LinkedIn</li>
        </ul>
      </div>
    </div>
  );
}

export default Subscribe
