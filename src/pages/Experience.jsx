import { useState } from 'react';
import { Container } from '@mui/material';
import SectionTitle from '../components/SectionTitle.jsx';
import ExperienceCard from '../components/ExperienceCard.jsx';
import PreviewDialog from '../components/PreviewDialog.jsx';
import { experience } from '../data.js';
export default function Experience(){const [preview,setPreview]=useState(null);return <Container maxWidth="lg" className="page-content"><SectionTitle eyebrow="Experience" title="Applied learning, real teams" description="Research and business analysis experience across two internships."/><div className="card-grid">{experience.map(item=><ExperienceCard key={item.org} item={item} onPreview={(image,title)=>setPreview({image,title})}/>)}</div><PreviewDialog item={preview} onClose={()=>setPreview(null)}/></Container>}
