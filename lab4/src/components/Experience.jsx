import { Box, Chip, Paper, Typography } from "@mui/material";
import usePageTitle from "../hooks/usePageTitle";

const tech = ["C#", ".NET Framework", "T-SQL", "SQL Server"];

export default function Experience() {
  usePageTitle("Experience — Davyd Shmyhelskyi");

  return (
    <Box sx={{ py: 4, maxWidth: 820 }}>
      <Typography variant="h3" component="h1" fontWeight={700} gutterBottom>
        Experience
      </Typography>

      <Paper variant="outlined" sx={{ p: 3 }} component="section" aria-labelledby="itenterprise">
        <Typography id="itenterprise" variant="h5" component="h2">
          IT-Enterprise
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          Back-End Developer · March 2026 – Present
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, my: 2 }} role="list" aria-label="Technologies">
          {tech.map((t) => (
            <Chip key={t} label={t} role="listitem" size="small" />
          ))}
        </Box>
        <Typography>
          Server-side business logic for IT-Enterprise ERP modules: Grain Elevator, Sowing Planning, Fleet Management and more. Documents, screen forms, data imports, statistical and tax reports. Team of 8.
        </Typography>
      </Paper>

      <Box component="section" aria-labelledby="education" sx={{ mt: 4 }}>
        <Typography id="education" variant="h5" component="h2" gutterBottom>
          Education
        </Typography>
        <Typography>National University of Ostroh Academy, Computer Science.</Typography>
        <Typography>CS50 (Harvard University via edX), 2024.</Typography>
      </Box>
    </Box>
  );
}
