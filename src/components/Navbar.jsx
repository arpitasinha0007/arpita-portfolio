import { useState } from 'react';
import { AppBar, Toolbar, IconButton, Drawer, List, ListItemButton, ListItemText, Box, Button } from '@mui/material';
import MenuRounded from '@mui/icons-material/MenuRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { NavLink } from 'react-router-dom';
const links = [['Home','/'],['About','/about'],['Education','/education'],['Skills','/skills'],['Experience','/experience'],['Projects','/projects'],['Achievements','/achievements'],['Certifications','/certifications'],['Resume','/resume'],['Contact','/contact']];
export default function Navbar() {
 const [open,setOpen]=useState(false);
 const items = (mobile=false) => links.map(([label,path]) => <Button key={path} component={NavLink} to={path} end={path==='/'} onClick={()=>setOpen(false)} className={({isActive})=>`nav-link${isActive?' active':''}`} color="inherit">{label}</Button>);
 return <AppBar position="sticky" elevation={0} className="navbar"><Toolbar className="nav-toolbar"><NavLink to="/" className="brand">AS<span>.</span></NavLink><Box className="desktop-links">{items()}</Box><IconButton className="mobile-menu" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<CloseRounded/>:<MenuRounded/>}</IconButton></Toolbar><Drawer anchor="right" open={open} onClose={()=>setOpen(false)} PaperProps={{className:'mobile-drawer'}}><List>{links.map(([label,path])=><ListItemButton key={path} component={NavLink} to={path} end={path==='/'} onClick={()=>setOpen(false)}><ListItemText primary={label}/></ListItemButton>)}</List></Drawer></AppBar>
}
