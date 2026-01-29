import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ArticlesSection = styled.section`
  padding: 6rem 0;
  background-color: #f8f9fa;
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

const ArticlesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const ArticleCard = styled(motion.article)`
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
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

const ArticleImage = styled.div`
  height: 180px;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
`;

const ArticleContent = styled.div`
  padding: 1.5rem;
`;

const ArticleTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
  color: #000;
  line-height: 1.4;
`;

const ArticleMeta = styled.div`
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 0.875rem;
  margin-bottom: 1rem;
`;

const ArticleExcerpt = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ArticleLink = styled.a`
  display: inline-block;
  color: #e01e5a;
  font-weight: 600;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

const ViewAllButton = styled(motion.button)`
  display: block;
  margin: 3rem auto 0;
  padding: 0.8rem 2rem;
  background-color: #e01e5a;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #c7184d;
  }
`;

const articles = [
  {
    title: "Ten years of Jaeger",
    excerpt: "In the fast-paced world of software, reaching such a milestone is a testament to a project's resilience, utility, and the community that supports it.",
    author: "Jonah Kowall",
    date: "Aug 6, 2025",
    icon: "📅"
  },
  {
    title: "Learnings from LFX Mentorship Program",
    excerpt: "Starting this journey was both exciting and fulfilling — and now, here I am at the finish line...",
    author: "Hariom Gupta",
    date: "May 19, 2025",
    icon: "🎓"
  },
  {
    title: "Jaeger's 9 year history",
    excerpt: "Jaeger, the popular open-source distributed tracing platform, has had a successful 9 year history as being one of the first graduated projects in the CNCF.",
    author: "Yuri Shkuro",
    date: "Nov 23, 2024",
    icon: "📚"
  }
];

const Articles: React.FC = () => {
  return (
    <ArticlesSection id="blog">
      <div className="container">
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Latest articles from our blog
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Insights, tutorials, and updates from the Jaeger community
        </SectionSubtitle>
        
        <ArticlesContainer>
          {articles.map((article, index) => (
            <ArticleCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ArticleImage>{article.icon}</ArticleImage>
              <ArticleContent>
                <ArticleTitle>{article.title}</ArticleTitle>
                <ArticleMeta>
                  <span>{article.author}</span>
                  <span>{article.date}</span>
                </ArticleMeta>
                <ArticleExcerpt>{article.excerpt}</ArticleExcerpt>
                <ArticleLink href="#">Read more →</ArticleLink>
              </ArticleContent>
            </ArticleCard>
          ))}
        </ArticlesContainer>
        
        <ViewAllButton
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View All Articles
        </ViewAllButton>
      </div>
    </ArticlesSection>
  );
};

export default Articles;