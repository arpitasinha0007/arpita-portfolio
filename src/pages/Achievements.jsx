import { useState } from 'react';
import { Container } from '@mui/material';
import SectionTitle from '../components/SectionTitle.jsx';
import AchievementCard from '../components/AchievementCard.jsx';
import PreviewDialog from '../components/PreviewDialog.jsx';
import { achievements } from '../data.js';
export default function Achievements(){const [preview,setPreview]=useState(null);return <Container maxWidth="lg" className="page-content"><SectionTitle eyebrow="Selected recognition" title="Milestones worth sharing" description="A few moments from competitions, research and student leadership."/><div className="card-grid">{achievements.map(item=><AchievementCard key={item.title} item={item} onPreview={(image,title)=>setPreview({image,title})}/>)}</div><PreviewDialog item={preview} onClose={()=>setPreview(null)}/></Container>}
