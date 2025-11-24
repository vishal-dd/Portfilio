import React from 'react'
import { Box, Typography, Paper, List, ListItem } from '@mui/material'


export default function Experience(){
return (
<Box id="experience" sx={{py:6}}>
<Typography variant="h4" align="center" sx={{mb:3}}>Internship Experience</Typography>
<Paper sx={{p:2, mb:2}}>
<Typography variant="h6">Web Developer</Typography>
<List>
<ListItem>Developed and maintained responsive websites using HTML, CSS, and JavaScript</ListItem>
<ListItem>Collaborated with design team to implement user-friendly interfaces</ListItem>
<ListItem>Optimized website performance and improved load times</ListItem>
<ListItem>Integrated RESTful APIs to fetch and display dynamic content</ListItem>
<ListItem>Optimized websites for cross-browser compatibility and mobile responsiveness</ListItem>
</List>
</Paper>
<Paper sx={{p:2}}>
<Typography variant="h6">Backend Developer</Typography>
<List>
<ListItem>Developed and maintained RESTful APIs using Node.js and Express.js</ListItem>
<ListItem>Designed and implemented efficient database schemas using MongoDB and Mongoose</ListItem>
<ListItem>Integrated third-party APIs and implemented JWT-based authentication and authorization</ListItem>
<ListItem>Improved backend performance by optimizing API queries and middleware pipelines</ListItem>
<ListItem>Collaborated with frontend developers to ensure seamless integration with REST APIs</ListItem>

</List>
</Paper>
</Box>
)
}