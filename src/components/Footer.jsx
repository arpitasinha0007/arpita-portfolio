import { Box, Container, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
export default function Footer(){return <Box component="footer" className="footer"><Container maxWidth="lg"><div>Designed and developed by Arpita Sinha</div><div>© 2026 Arpita Sinha · <Link component={RouterLink} to="/contact">Get in touch</Link></div></Container></Box>}
