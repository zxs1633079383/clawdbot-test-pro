import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeroSection = styled.section`
  padding: 10rem 0 6rem;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf9 100%);
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 8rem 0 4rem;
  }
`;

const HeroContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  max-width: 800px;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.5rem;
  color: #555;
  margin-bottom: 2.5rem;
  max-width: 700px;
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const ButtonsContainer = styled(motion.div)`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    max-width: 300px;
  }
`;

const Button = styled(motion.button)`
  padding: 0.8rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  
  &.primary {
    background-color: #e01e5a;
    color: white;
    
    &:hover {
      background-color: #c7184d;
      transform: translateY(-2px);
    }
  }
  
  &.secondary {
    background-color: transparent;
    color: #000;
    border: 2px solid #000;
    
    &:hover {
      background-color: #f5f5f5;
      transform: translateY(-2px);
    }
  }
`;

const StatsContainer = styled(motion.div)`
  display: flex;
  gap: 3rem;
  margin-top: 3rem;
  justify-content: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #e01e5a;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: #666;
`;

const Hero: React.FC = () => {
  return (
    <HeroSection>
      <HeroContainer>
        <Title
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Monitor and troubleshoot workflows in complex distributed systems
        </Title>
        
        <Subtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Jaeger, inspired by Dapper and OpenZipkin, is a distributed tracing platform used for monitoring and troubleshooting microservices-based distributed systems.
        </Subtitle>
        
        <ButtonsContainer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button
            className="primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </Button>
          <Button
            className="secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View on GitHub
          </Button>
        </ButtonsContainer>
        
        <StatsContainer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <StatItem>
            <StatValue>100%</StatValue>
            <StatLabel>Open Source</StatLabel>
          </StatItem>
          <StatItem>
            <StatValue>Cloud Native</StatValue>
            <StatLabel>Solution</StatLabel>
          </StatItem>
          <StatItem>
            <StatValue>Infinite</StatValue>
            <StatLabel>Scale</StatLabel>
          </StatItem>
        </StatsContainer>
      </HeroContainer>
    </HeroSection>
  );
};

export default Hero;