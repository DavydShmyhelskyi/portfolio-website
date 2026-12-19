import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import usePageTitle from "../hooks/usePageTitle";
import useScrollToHash from "../hooks/useScrollToHash";
import { cases, howIWork } from "../content/portfolio";

const tech = ["C#", ".NET Framework", "T-SQL", "SQL Server"];

export default function Experience() {
  usePageTitle("Experience — Davyd Shmyhelskyi");
  // Прямий перехід на картку за якорем (#grain-elevator тощо).
  useScrollToHash();

  return (
    <Box sx={{ py: { xs: 3, md: 6 }, maxWidth: 960 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Experience
      </Typography>

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }} component="section" aria-labelledby="itenterprise">
        <Typography id="itenterprise" variant="h5" component="h2">
          IT-Enterprise
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          Back-End Developer · March 2026 – Present · team of 8
        </Typography>
        <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ my: 2 }} role="list" aria-label="Technologies">
          {tech.map((t) => (
            <Chip key={t} label={t} role="listitem" size="small" color="primary" variant="outlined" />
          ))}
        </Stack>
        <Typography>
          I work on MASTER, an ERP product by IT-Enterprise, including its MASTER: Agro edition for agribusiness. I write server-side business logic: documents, screens, data imports and statutory reports. The work is reviewed by a mentor and delivered through the team's version control and release process.
        </Typography>
      </Paper>

      <Box component="section" aria-labelledby="cases" sx={{ mt: 5 }}>
        <Typography id="cases" variant="h5" component="h2" gutterBottom>
          What I work on
        </Typography>
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
          {cases.map((c) => (
            <Paper
              key={c.id}
              id={c.id}
              variant="outlined"
              component="article"
              aria-labelledby={`${c.id}-title`}
              sx={{ p: 3, scrollMarginTop: 96 }}
            >
              <Typography id={`${c.id}-title`} variant="h6" component="h3" gutterBottom>
                {c.title}
              </Typography>
              <Typography variant="body2">
                <strong>Context:</strong> {c.context}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>What I did:</strong> {c.did}
              </Typography>
              <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ mt: 2 }} role="list" aria-label="Technologies">
                {c.tech.map((t) => (
                  <Chip key={t} label={t} size="small" role="listitem" />
                ))}
              </Stack>
            </Paper>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="how-i-work" sx={{ mt: 5 }}>
        <Typography id="how-i-work" variant="h5" component="h2" gutterBottom>
          How I work
        </Typography>
        <Box component="ul" sx={{ pl: 3, m: 0 }}>
          {howIWork.map((t) => (
            <Typography key={t} component="li" sx={{ mb: 1 }}>
              {t}
            </Typography>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="education" sx={{ mt: 5 }}>
        <Typography id="education" variant="h5" component="h2" gutterBottom>
          Education
        </Typography>
        <Typography>National University of Ostroh Academy, Computer Science.</Typography>
        <Typography>CS50 (Harvard University via edX), 2024.</Typography>
      </Box>
    </Box>
  );
}
