// src/components/Projects.jsx
import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Chip,
} from "@mui/material";
import projects from "../data/projects";

export default function Projects() {
  return (
    <Box id="projects" sx={{ py: 8 }}>
      <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight:700 }}>
        Selected Projects
      </Typography>

      <Grid container spacing={3}>
        {projects.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card
              elevation={6}
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform .24s ease, box-shadow .24s ease",
                "&:hover": { transform: "translateY(-8px)", boxShadow: "0 20px 50px rgba(32,41,60,0.15)" },
              }}
            >
              <CardMedia component="img" height="200" image={p.img} alt={p.title} />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" sx={{ fontWeight:700 }}>{p.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {p.desc}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <Chip label="React" size="small" sx={{ mr: 1 }} />
                  <Chip label="Node" size="small" sx={{ mr: 1 }} />
                  <Chip label="MongoDB" size="small" />
                </Box>
              </CardContent>

              <CardActions>
                <Button size="small" href={p.url} target="_blank" rel="noreferrer">
                  View
                </Button>
                <Button size="small">Details</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
