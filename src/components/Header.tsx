import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  z-index: 1000;
  padding: 1rem 0;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Logo = styled(motion.div)`
  font-size: 1.5rem;
  font-weight: bold;
  color: #000;
  display: flex;
  align-items: center;
  
  img {
    height: 40px;
    margin-right: 10px;
  }
`;

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-weight: 500;
  color: #333;
  transition: color 0.3s ease;
  
  &:hover {
    color: #e01e5a;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Button = styled(motion.button)`
  background-color: #e01e5a;
  color: white;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #c7184d;
  }
`;

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <Nav>
        <Logo
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img 
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTIgMmMtNS41IDIwLTggOC04IDhTNiAxNy41IDEyIDJ6Ii8+PHBhdGggZD0iTTEyIDJjNS41IDIwIDggOC04IDhTNiAxNy41IDEyIDJ6Ii8+PC9zdmc+" 
            alt="Jaeger Logo" 
          />
          Jaeger
        </Logo>
        
        <NavLinks>
          <li><NavLink href="#why-jaeger">Why Jaeger</NavLink></li>
          <li><NavLink href="#get-started">Get Started</NavLink></li>
          <li><NavLink href="#documentation">Documentation</NavLink></li>
          <li><NavLink href="#community">Community</NavLink></li>
          <li><NavLink href="#blog">Blog</NavLink></li>
        </NavLinks>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <NavLink href="#search">🔍</NavLink>
          <Button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            GitHub
          </Button>
        </div>
        
        <MobileMenuButton>☰</MobileMenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;