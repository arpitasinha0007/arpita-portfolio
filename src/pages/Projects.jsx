import { Container } from '@mui/material';
import SectionTitle from '../components/SectionTitle.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data.js';
export default function Projects(){return <Container maxWidth="lg" className="page-content"><SectionTitle eyebrow="Selected work" title="Projects and experiments" description="A selection of software, machine learning and data analytics projects."/><div className="card-grid">{projects.map(project=><ProjectCard key={project.number} project={project}/>)}</div></Container>}
