import { Avatar, Box, Button, Link, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import myPhoto from "./img/myPhoto.jpg";
import usePageTitle from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("Davyd Shmyhelskyi — C# / .NET Developer");

  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 3 }}>
        <Avatar alt="Davyd Shmyhelskyi" src={myPhoto} sx={{ width: 140, height: 140 }} imgProps={{ width: 140, height: 140 }} />
        <Box sx={{ flex: "1 1 280px" }}>
          <Typography variant="h3" component="h1" fontWeight={700}>
            Davyd Shmyhelskyi
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary">
            Middle C# / .NET Developer
          </Typography>
        </Box>
      </Box>

      <Typography sx={{ mt: 3, maxWidth: 720 }}>
        I am a back-end developer at IT-Enterprise, where I write server-side business logic for ERP modules in C# and T-SQL. Outside of work I build ToolSnap, a tool and vehicle inventory system with an ASP.NET Core server, a React admin panel and a Flutter mobile app. I study Computer Science at the National University of Ostroh Academy.
      </Typography>

      <Box component="nav" aria-label="Profiles" sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1 }}>
        <Button variant="contained" component="a" href="https://github.com/DavydShmyhelskyi" target="_blank" rel="noreferrer">
          GitHub
        </Button>
        <Button variant="contained" component="a" href="https://www.linkedin.com/in/david-shmyhelskyi-705764344" target="_blank" rel="noreferrer">
          LinkedIn
        </Button>
        {/* TODO(Давид): додати посилання на Telegram, у поточному сайті його немає */}
        <Button variant="outlined" component="a" href="https://drive.google.com/file/d/1JeRMymfvO30xPKnvrfzC3t29kAfSKG9G/view?usp=drive_link" target="_blank" rel="noreferrer">
          CV (PDF)
        </Button>
      </Box>

      <Box component="section" aria-labelledby="projects" sx={{ mt: 5 }}>
        <Typography id="projects" variant="h5" component="h2" gutterBottom>
          Projects
        </Typography>
        <Paper variant="outlined" sx={{ p: 3, maxWidth: 720 }}>
          <Typography variant="h6" component="h3">
            ToolSnap
          </Typography>
          <Typography sx={{ my: 1 }}>
            Inventory system for tools and vehicles: issue, return and transfer with photo evidence, Gemini-based tool recognition, server-side location checks.
          </Typography>
          <Link component={RouterLink} to="/toolsnap">
            Read the details
          </Link>
        </Paper>
      </Box>
    </Box>
  );
}
