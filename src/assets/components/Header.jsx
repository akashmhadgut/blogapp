// src/assets/components/Header.jsx

import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

function Header() {
    // Style for the active NavLink
    const activeLinkStyle = {
        color: '#FFFFFF',
        textDecoration: 'underline',
        textUnderlineOffset: '5px',
    };

    return (
        <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="shadow-sm">
            <Container>
                <Navbar.Brand as={NavLink} to="/">BLOGAPP</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <NavLink 
                            to="/" 
                            className="nav-link"
                            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                        >
                            BLOGS
                        </NavLink>
                        <NavLink 
                            to="/html" 
                            className="nav-link"
                            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                        >
                            HTML
                        </NavLink>
                        <NavLink 
                            to="/css" 
                            className="nav-link"
                            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                        >
                            CSS
                        </NavLink>
                        <NavLink 
                            to="/js" 
                            className="nav-link"
                            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                        >
                            JAVASCRIPT
                        </NavLink>
                        <NavLink 
                            to="/react" 
                            className="nav-link"
                            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                        >
                            REACT
                        </NavLink>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;