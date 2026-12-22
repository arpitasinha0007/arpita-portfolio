import { Container } from '@mui/material';
import SectionTitle from '../components/SectionTitle.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { skills } from '../data.js';
export default function Skills(){return <Container maxWidth="lg" className="page-content"><SectionTitle eyebrow="Technical toolkit" title="Areas I’ve explored" description="Technologies and concepts explored across coursework, research and projects."/><div className="card-grid skills-grid">{skills.map(item=><SkillCard key={item.title} item={item}/>)}</div></Container>}
