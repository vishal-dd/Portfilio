import React from 'react'
import { Box, Typography, Grid, Paper } from '@mui/material'


export default function Education(){
return (
<Box id="education" sx={{py:6}}>
<Typography variant="h4" align="center" sx={{mb:3}}>Education</Typography>
<Grid container spacing={2}>
<Grid item xs={12} md={6}>
<Paper sx={{p:2}} elevation={2}>
<Typography variant="h6">Bachelor of Chemistry (B.Sc)</Typography>
<Typography>Lokenet Marutiravji Ghule patil college,ahmednagar </Typography>
</Paper>
</Grid>
<Grid item xs={12} md={6}>
<Paper sx={{p:2}} elevation={2}>
<Typography variant="h6">Master of Science in Chemistry (M.Sc) pursuing</Typography>
<Typography>Jijamat Colleage of Science & Art Bhenda</Typography>
<Typography variant="caption">Relevant coursework: Web Development, Backend Development, Database Management</Typography>
</Paper>
</Grid>
</Grid>
</Box>
)
}