import React from 'react'
import { Box, Typography } from '@mui/material'


export default function Footer(){
return (
<Box component="footer" sx={{py:3, bgcolor:'primary.main', color:'white', mt:4}}>
<Typography align="center">© {new Date().getFullYear()} Vishal Sable. All rights reserved.</Typography>
</Box>
)
}