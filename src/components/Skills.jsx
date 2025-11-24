import React from 'react'
import { Box, Typography, Chip } from '@mui/material'


const skills = ['HTML5','CSS3','JavaScript','React','Node.js','Express.js','MongoDB','Mongoose','Redux','Git']


export default function Skills(){
return (
<Box id="skills" sx={{py:6, textAlign:'center'}}>
<Typography variant="h4" sx={{mb:3}}>Skills</Typography>
<Box sx={{display:'flex',gap:1,flexWrap:'wrap',justifyContent:'center'}}>
{skills.map(s=> <Chip key={s} label={s} sx={{m:0.5}} />)}
</Box>
</Box>
)
}