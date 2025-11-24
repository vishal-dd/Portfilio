import React from 'react'
import { Container, Box } from '@mui/material'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'


export default function App(){
return (
<Box>
<Navbar />
<main>
<Hero />
<Container maxWidth="lg">
<About />
<Education />
<Experience />
<Projects />
<Skills />
<Contact />
</Container>
</main>
<Footer />
</Box>
)
}