import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FeaturesSection = styled.section`
  padding: 6rem 0;
  background-color: #fff;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  text-align: center;
  color: #666;
  max-width: 700px;
  margin: 0 auto 4rem;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const FeaturesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled(motion.div)`
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #eee;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
  
  @media (max-width: 768px) {
    &:hover {
      transform: none; /* Disable hover effect on mobile */
    }
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #e01e5a 0%, #ff6b6b 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  
  svg {
    width: 28px;
    height: 28px;
    color: white;
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #000;
`;

const FeatureDescription = styled.p`
  color: #666;
  line-height: 1.6;
`;

const features = [
  {
    title: "Distributed Tracing",
    description: "Map the flow of requests and data as they traverse a distributed system. Identify performance bottlenecks and troubleshoot errors effectively.",
    icon: "🔍"
  },
  {
    title: "Performance Monitoring",
    description: "Monitor latency, throughput, and error rates across your microservices. Understand dependencies between services and optimize performance.",
    icon: "⚡"
  },
  {
    title: "Service Dependency Analysis",
    description: "Visualize the relationships and dependencies between services in your distributed system. Understand how services interact with each other.",
    icon: "🔗"
  },
  {
    title: "Open Standards",
    description: "Built on industry standards like OpenTelemetry and OpenTracing. Compatible with various languages and frameworks.",
    icon: "📜"
  },
  {
    title: "High Scalability",
    description: "Designed to handle high-volume traffic with minimal overhead. Infinitely scalable to meet your growing needs.",
    icon: "📈"
  },
  {
    title: "Cloud Native",
    description: "Built for modern cloud environments. Integrates seamlessly with Kubernetes, Docker, and other cloud-native technologies.",
    icon: "☁️"
  }
];

const Features: React.FC = () => {
  return (
    <FeaturesSection id="why-jaeger">
      <div className="container">
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why Jaeger?
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Distributed tracing observability platforms, such as Jaeger, are essential for modern software applications that are architected as microservices.
        </SectionSubtitle>
        
        <FeaturesContainer>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <FeatureIcon>{feature.icon}</FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesContainer>
      </div>
    </FeaturesSection>
  );
};

export default Features;