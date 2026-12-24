import { alpha } from "@mui/material/styles";
import { Avatar, Box, Button, Chip, Link, Paper, Stack, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CodeIcon from "@mui/icons-material/Code";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { Link as RouterLink } from "react-router-dom";
import myPhoto from "./img/myPhoto.jpg";
import usePageTitle from "../hooks/usePageTitle";
import { hardSkills, languages, otherProjects, softSkills } from "../content/portfolio";
import { demoUrl, repos } from "../content/toolsnap";

const sectionSx = { mt: 7, scrollMarginTop: 96 };

function Heading({ id, children }) {
  return (
    <Typography id={id} variant="h4" component="h2" sx={{ mb: 3 }}>
      {children}
    </Typography>
  );
}

export default function Home() {
  usePageTitle("Davyd Shmyhelskyi — C# / .NET Developer");

  return (
    <Box sx={{ py: { xs: 3, md: 6 } }}>
      <Box
        component="section"
        aria-labelledby="hero"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: { xs: 3, md: 6 },
          p: { xs: 3, md: 6 },
          borderRadius: 4,
          border: "2px solid",
          borderColor: (t) => alpha(t.palette.primary.main, 0.6),
          bgcolor: (t) => alpha(t.palette.primary.main, 0.08),
        }}
      >
        <Avatar
          alt="Davyd Shmyhelskyi"
          src={myPhoto}
          sx={{ width: 150, height: 150, border: "3px solid", borderColor: "primary.main" }}
          imgProps={{ width: 150, height: 150 }}
        />
        <Box sx={{ flex: "1 1 320px" }}>
          <Typography id="hero" variant="h2" component="h1" sx={{ fontSize: { xs: "2.2rem", md: "3.2rem" } }}>
            Davyd Shmyhelskyi
          </Typography>
          <Typography variant="h5" component="p" color="primary" sx={{ mt: 0.5 }}>
            Middle C# / .NET Developer
          </Typography>
          <Typography sx={{ mt: 2, maxWidth: 680, fontSize: "1.05rem" }}>
            I am a back-end developer at IT-Enterprise, where I write server-side business logic in C# and T-SQL for MASTER, the company's ERP product, including its MASTER: Agro edition. Outside of work a friend and I build ToolSnap, a tool and vehicle inventory system with an ASP.NET Core server, a React admin panel and a Flutter mobile app. I study Computer Science at the National University of Ostroh Academy.
          </Typography>

          <Stack component="nav" aria-label="Profiles" direction="row" useFlexGap flexWrap="wrap" spacing={1.5} sx={{ mt: 3 }}>
            <Button
              variant="contained"
              size="large"
              component={RouterLink}
              to="/toolsnap#source-code"
              startIcon={<CodeIcon />}
            >
              ToolSnap source code
            </Button>
            <Button variant="contained" size="large" component="a" href={demoUrl} target="_blank" rel="noreferrer" startIcon={<PlayArrowIcon />}>
              Try the live demo
            </Button>
            <Button variant="outlined" size="large" component="a" href="https://github.com/DavydShmyhelskyi" target="_blank" rel="noreferrer" startIcon={<GitHubIcon />}>
              GitHub
            </Button>
            <Button variant="outlined" size="large" component="a" href="https://www.linkedin.com/in/davyd-shmyhelskyi-705764344/" target="_blank" rel="noreferrer" startIcon={<LinkedInIcon />}>
              LinkedIn
            </Button>
            {/* TODO(Давид): додати посилання на Telegram, у поточному сайті його немає */}
            <Button variant="outlined" size="large" component="a" href="https://drive.google.com/file/d/1IMVmvxOpiPRh-17dQ8MSEvHnfqpnvFJG/view?usp=sharing" target="_blank" rel="noreferrer" startIcon={<DescriptionOutlinedIcon />}>
              CV (PDF)
            </Button>
          </Stack>
        </Box>
      </Box>

      <Box component="section" aria-labelledby="skills" sx={sectionSx}>
        <Heading id="skills">Skills</Heading>
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" } }}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Hard skills
            </Typography>
            {hardSkills.map((g) => (
              <Box key={g.area} sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  {g.area}
                </Typography>
                <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ mt: 0.5 }}>
                  {g.items.map((i) => (
                    <Chip key={i} label={i} color="primary" variant="outlined" />
                  ))}
                </Stack>
              </Box>
            ))}
          </Paper>

          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Soft skills
            </Typography>
            <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1}>
              {softSkills.map((s) => (
                <Chip key={s} label={s} color="secondary" variant="outlined" />
              ))}
            </Stack>
            <Typography variant="h6" component="h3" sx={{ mt: 3 }} gutterBottom>
              Languages
            </Typography>
            <Box component="dl" sx={{ m: 0 }}>
              {languages.map(([l, level]) => (
                <Box key={l} sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                  <Typography component="dt">{l}</Typography>
                  <Typography component="dd" color="text.secondary" sx={{ m: 0 }}>
                    {level}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>
      </Box>

      <Box component="section" aria-labelledby="projects" sx={sectionSx}>
        <Heading id="projects">Projects</Heading>
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, borderColor: "primary.main", borderWidth: 2 }}>
          <Typography variant="overline" color="primary">
            Main project
          </Typography>
          <Typography variant="h5" component="h3">
            ToolSnap
          </Typography>
          <Typography sx={{ my: 1.5, maxWidth: 760 }}>
            Inventory system for tools and vehicles: issue, return and transfer with photo evidence, Gemini-based tool recognition, server-side location checks. ASP.NET Core server, React admin panel and Flutter mobile app.
          </Typography>
          <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ mb: 2 }}>
            {repos.map((r) => (
              <Chip key={r.name} label={r.tag} size="small" />
            ))}
          </Stack>
          <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1.5}>
            <Button variant="contained" component={RouterLink} to="/toolsnap#source-code" startIcon={<CodeIcon />}>
              Source code
            </Button>
            <Button variant="outlined" component={RouterLink} to="/toolsnap">
              Read the details
            </Button>
          </Stack>
        </Paper>

        <Typography variant="h6" component="h3" sx={{ mt: 4, mb: 2 }}>
          More on GitHub
        </Typography>
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
          {otherProjects.map((p) => (
            <Paper key={p.name} variant="outlined" sx={{ p: 3 }}>
              <Chip label={p.kind} size="small" color="secondary" variant="outlined" />
              <Typography variant="h6" component="h4" sx={{ mt: 1 }}>
                {p.name}
              </Typography>
              <Typography variant="body2" sx={{ my: 1 }}>
                {p.text}
              </Typography>
              <Link href={p.url} target="_blank" rel="noreferrer">
                View on GitHub
              </Link>
            </Paper>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
