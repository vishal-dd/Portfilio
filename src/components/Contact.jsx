import React, {useState} from 'react'
import { Box, Typography, Paper, TextField, Button, Snackbar, Alert } from '@mui/material'


export default function Contact(){
const [form, setForm] = useState({name:'',email:'',message:''})
const [open, setOpen] = useState(false)


const handleChange = e => setForm({...form,[e.target.name]:e.target.value})
const handleSubmit = e => {
e.preventDefault()
setOpen(true)
setForm({name:'',email:'',message:''})
}


return (
<Box id="contact" sx={{py:6}}>
<Typography variant="h4" align="center" sx={{mb:3}}>Contact</Typography>
<Paper sx={{p:3,maxWidth:700,margin:'0 auto'}}>
<Typography>Feel free to reach out to me for collaborations or just to say hi!</Typography>
<Box component="form" onSubmit={handleSubmit} sx={{mt:2,display:'grid',gap:1}}>
<TextField label="Name" name="name" value={form.name} onChange={handleChange} required />
<TextField label="Email" name="email" value={form.email} onChange={handleChange} required />
<TextField label="Message" name="message" value={form.message} onChange={handleChange} multiline rows={4} required />
<Button type="submit" variant="contained">Send Message</Button>
</Box>
<Typography sx={{mt:2}}>Email: vishalsable640@gmail.com | Phone: 7775030706</Typography>
<Box sx={{mt:1}}>
<a href="https://github.com/vishal-dd/react-app" target="_blank" rel="noreferrer">GitHub</a> •
<a href="www.linkedin.com/in/vishalsable775" target="_blank" rel="noreferrer">LinkedIn</a>
</Box>
</Paper>
<Snackbar open={open} autoHideDuration={3000} onClose={()=>setOpen(false)}>
<Alert severity="success">Message sent (demo) — thank you!</Alert>
</Snackbar>
</Box>
)
}

