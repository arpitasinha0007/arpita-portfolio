import { Box, Typography } from '@mui/material';
export default function SectionTitle({eyebrow,title,description}){return <Box className="section-title"><span className="eyebrow">{eyebrow}</span><Typography variant="h1">{title}</Typography>{description&&<Typography className="section-description">{description}</Typography>}</Box>}
