import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const titles={'/':'Arpita Sinha | Portfolio','/about':'About | Arpita Sinha','/education':'Education | Arpita Sinha','/skills':'Skills | Arpita Sinha','/experience':'Experience | Arpita Sinha','/projects':'Projects | Arpita Sinha','/achievements':'Achievements | Arpita Sinha','/certifications':'Certifications | Arpita Sinha','/resume':'Resume | Arpita Sinha','/contact':'Contact | Arpita Sinha'};
export default function ScrollToTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); document.title=titles[pathname]||titles['/']; }, [pathname]); return null; }
