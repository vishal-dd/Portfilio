import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'



const links = [
{label:'About', href:'#about'},
{label:'Education', href:'#education'},
{label:'Experience', href:'#experience'},
{label:'Projects', href:'#projects'},
{label:'Skills', href:'#skills'},
{label:'Contact', href:'#contact'},
]


export default function Navbar(){
return (
<AppBar position="fixed" color="primary" elevation={6}>
<Toolbar sx={{display:'flex',justifyContent:'space-between'}}>
<Typography variant="h6" sx={{fontWeight:700}}>Vishal Sable</Typography>
<Box sx={{display:{xs:'none',sm:'flex'},gap:2}}>
{links.map(l=> (
<Button key={l.label} href={l.href} color="inherit">{l.label}</Button>
))}
</Box>
</Toolbar>
</AppBar>
)
}