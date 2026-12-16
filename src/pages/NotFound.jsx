import React from 'react';
import { Link } from 'react-router-dom';
import { useTexts } from '../context/content-context';
import AnimatedCopy from '../components/AnimatedCopy/AnimatedCopy';
import './About/About.css';

const NotFound = () => {
  const t = useTexts('notFound');

  return (
    <div className="page about mt-4" style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <AnimatedCopy tag="h1" animateOnScroll={true} className="about-title mt-4" style={{ fontSize: '3rem', color: 'var(--primary)' }}>
        {t.title}
      </AnimatedCopy>
      <AnimatedCopy tag="h3" animateOnScroll={true} style={{ marginTop: '1.5em', color: 'var(--primary)' }}>
        {t.description}
      </AnimatedCopy>
    </div>
  );
};

export default NotFound; 