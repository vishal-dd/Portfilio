// src/components/Hero.jsx
import React from "react";
import { Box, Typography, Avatar, Button, Stack } from "@mui/material";
import resume from '../assets/vishal_sable_fr.pdf';


import profilePic from "../assets/my pic.jpeg"; // keep this in src/assets

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={{
        pt: 12,
        pb: 8,
        textAlign: "center",
        background: "linear-gradient(180deg, rgba(74,144,226,0.06), transparent)",
      }}
    >
      <Avatar
        src={profilePic}
        alt="Vishal Sable"
        sx={{
          width: 200,
          height: 200,
          margin: "0 auto",
          border: "6px solid #fff",
          boxShadow: "0 8px 30px rgba(46,60,80,0.18)",
        }}
      />

      <Typography variant="h3" sx={{ mt: 2, fontWeight: 800 }}>
        Vishal Sable
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
        Full-Stack MERN Developer — React | Node.js | MongoDB
      </Typography>


      
      <Stack direction="row" spacing={2} justifyContent="center">
        <Button variant="contained" size="large" href="#projects">
          View Projects
        </Button>
        <Button
          variant="outlined"
          size="large"
          target="_blank"
          rel="noreferrer"
          href={resume}
          download="vishal_sable_fr.pdf"
        >
          Download Resume
        </Button>
      </Stack>
    </Box>
  );
}
