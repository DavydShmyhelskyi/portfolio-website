import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import usePageTitle from "../hooks/usePageTitle";
import { cases } from "../content/portfolio";

const tech = ["C#", ".NET Framework", "T-SQL", "SQL Server"];

export default function Experience() {
  usePageTitle("Experience — Davyd Shmyhelskyi");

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
          Server-side business logic for IT-Enterprise ERP modules: Grain Elevator, Sowing Planning, Fleet Management and more. Documents, screen forms, data imports, statistical and tax reports.
        </Typography>
      </Paper>

      <Box component="section" aria-labelledby="cases" sx={{ mt: 5 }}>
        <Typography id="cases" variant="h5" component="h2" gutterBottom>
          What I work on
        </Typography>
        {/* TODO(Давид): додати конкретні деталі кейсів (складність, результат), без назв клієнтів і внутрішніх кодів */}
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
          {cases.map((c) => (
            <Paper key={c.title} variant="outlined" sx={{ p: 3 }}>
              <Typography variant="h6" component="h3" gutterBottom>
                {c.title}
              </Typography>
              <Typography variant="body2">
                <strong>Context:</strong> {c.task}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>What I did:</strong> {c.did}
              </Typography>
              <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ mt: 2 }}>
                {c.tech.map((t) => (
                  <Chip key={t} label={t} size="small" />
                ))}
              </Stack>
            </Paper>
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
