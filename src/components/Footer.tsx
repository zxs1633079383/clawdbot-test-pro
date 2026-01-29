import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterSection = styled.footer`
  background-color: #000;
  color: #fff;
  padding: 4rem 0 2rem;
  margin-top: auto;
`;

const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 3rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FooterColumn = styled.div`
  h3 {
    font-size: 1.25rem;
    margin-bottom: 1.5rem;
    color: #fff;
  }
  
  ul {
    list-style: none;
    
    li {
      margin-bottom: 0.75rem;
      
      a {
        color: #aaa;
        transition: color 0.3s ease;
        
        &:hover {
          color: #fff;
        }
      }
    }
  }
`;

const FooterLink = styled.a`
  color: #aaa;
  transition: color 0.3s ease;
  
  &:hover {
    color: #fff;
  }
`;

const Divider = styled.div`
  height: 1px;
  background-color: #333;
  margin: 2rem 0;
`;

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
  display: flex;
  align-items: center;
  
  img {
    height: 40px;
    margin-right: 10px;
  }
`;

const Copyright = styled.p`
  color: #aaa;
  font-size: 0.9rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  
  a {
    color: #aaa;
    font-size: 1.5rem;
    transition: color 0.3s ease;
    
    &:hover {
      color: #fff;
    }
  }
`;

const Footer: React.FC = () => {
  return (
    <FooterSection>
      <FooterContainer>
        <FooterGrid>
          <FooterColumn>
            <h3>Jaeger</h3>
            <ul>
              <li><FooterLink href="#">About</FooterLink></li>
              <li><FooterLink href="#">Careers</FooterLink></li>
              <li><FooterLink href="#">Contact Us</FooterLink></li>
            </ul>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Resources</h3>
            <ul>
              <li><FooterLink href="#">Documentation</FooterLink></li>
              <li><FooterLink href="#">Tutorials</FooterLink></li>
              <li><FooterLink href="#">Blog</FooterLink></li>
              <li><FooterLink href="#">Support</FooterLink></li>
            </ul>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Community</h3>
            <ul>
              <li><FooterLink href="#">GitHub</FooterLink></li>
              <li><FooterLink href="#">Slack</FooterLink></li>
              <li><FooterLink href="#">Twitter</FooterLink></li>
              <li><FooterLink href="#">Events</FooterLink></li>
            </ul>
          </FooterColumn>
          
          <FooterColumn>
            <h3>Legal</h3>
            <ul>
              <li><FooterLink href="#">Privacy Policy</FooterLink></li>
              <li><FooterLink href="#">Terms of Service</FooterLink></li>
              <li><FooterLink href="#">Cookie Policy</FooterLink></li>
            </ul>
          </FooterColumn>
        </FooterGrid>
        
        <Divider />
        
        <FooterBottom>
          <Logo>
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTIgMmMtNS41IDIwLTggOC04IDhTNiAxNy41IDEyIDJ6Ii8+PHBhdGggZD0iTTEyIDJjNS41IDIwIDggOC04IDhTNiAxNy41IDEyIDJ6Ii8+PC9zdmc+" 
              alt="Jaeger Logo" 
            />
            Jaeger
          </Logo>
          
          <Copyright>
            © {new Date().getFullYear()} Jaeger Tracing. All rights reserved.
          </Copyright>
          
          <SocialLinks>
            <a href="#" title="GitHub">📱</a>
            <a href="#" title="Twitter">🐦</a>
            <a href="#" title="LinkedIn">💼</a>
            <a href="#" title="YouTube">▶️</a>
          </SocialLinks>
        </FooterBottom>
      </FooterContainer>
    </FooterSection>
  );
};

export default Footer;