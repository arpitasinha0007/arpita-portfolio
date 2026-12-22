import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import AnimatedBackground from './components/AnimatedBackground.jsx';
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Education = lazy(() => import('./pages/Education.jsx'));
const Skills = lazy(() => import('./pages/Skills.jsx'));
const Experience = lazy(() => import('./pages/Experience.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Achievements = lazy(() => import('./pages/Achievements.jsx'));
const Certifications = lazy(() => import('./pages/Certifications.jsx'));
const Resume = lazy(() => import('./pages/Resume.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

export default function App() {
  return <BrowserRouter><ScrollToTop /><AnimatedBackground /><Navbar /><Box component="main" className="page-shell"><Suspense fallback={<div className="page-loading" role="status">Loading page…</div>}><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/education" element={<Education />} /><Route path="/skills" element={<Skills />} /><Route path="/experience" element={<Experience />} /><Route path="/projects" element={<Projects />} /><Route path="/achievements" element={<Achievements />} /><Route path="/certifications" element={<Certifications />} /><Route path="/resume" element={<Resume />} /><Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Home />} />
  </Routes></Suspense></Box><Footer /></BrowserRouter>;
}
