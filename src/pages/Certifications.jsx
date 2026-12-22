import { useState } from 'react';
import { Container } from '@mui/material';
import SectionTitle from '../components/SectionTitle.jsx';
import CertificateCard from '../components/CertificateCard.jsx';
import PreviewDialog from '../components/PreviewDialog.jsx';
import { certificates } from '../data.js';
export default function Certifications(){const [preview,setPreview]=useState(null);return <Container maxWidth="lg" className="page-content"><SectionTitle eyebrow="Certificates" title="Learning in practice" description="Explore the certificate images for completed courses."/><div className="card-grid three-col">{certificates.map(item=><CertificateCard key={item.title} item={item} onPreview={(image,title)=>setPreview({image,title})}/>)}</div><PreviewDialog item={preview} onClose={()=>setPreview(null)}/></Container>}
