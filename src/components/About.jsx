import React from 'react'
import { Box, Typography, Paper } from '@mui/material'


export default function About(){
return (
<Box id="about" sx={{py:6}}>
<Typography variant="h4" align="center" sx={{mb:3}}>About Me</Typography>
<Paper elevation={3} sx={{p:3}}>
<Typography>
Hello! I'm a passionate web developer with a keen interest in creating responsive and user-friendly applications. I love contributing to open-source projects and continuously learning new technologies. With a strong foundation in both front-end and back-end development, I strive to create efficient and scalable solutions for complex problems.
</Typography>
</Paper>
</Box>
)
}