import { Box, Button, Chip, Link, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Gallery from "./Gallery";
import usePageTitle from "../hooks/usePageTitle";
import useScrollToHash from "../hooks/useScrollToHash";
import { adminShots, decisions, githubProfile, mobileShots, repos, stack, status } from "../content/toolsnap";
import { visibleShots } from "../content/screenshots";

const sections = [
  ["source-code", "Source code"],
  ["overview", "Overview"],
  ["architecture", "Architecture"],
  ["tech-stack", "Tech stack"],
  ["key-decisions", "Key decisions"],
  ["usage-examples", "Usage examples"],
  ["status", "Status"],
];

// Відступ під липкою навігацією при переході за якорем.
const sectionSx = { mt: 5, scrollMarginTop: 96 };

function Section({ id, title, children }) {
  return (
    <Box component="section" id={id} aria-labelledby={`${id}-title`} sx={sectionSx}>
      <Typography id={`${id}-title`} variant="h5" component="h2" gutterBottom>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

export default function ToolSnap() {
  usePageTitle("ToolSnap: tool and vehicle inventory — Davyd Shmyhelskyi");
  useScrollToHash();

  const hasShots = visibleShots(adminShots).length + visibleShots(mobileShots).length > 0;

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" fontWeight={700}>
        ToolSnap
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
        Inventory system for tools and vehicles: server, admin panel and mobile app.
      </Typography>

      <Box component="nav" aria-label="ToolSnap sections" sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 2 }}>
        {sections.map(([id, label]) => (
          <Link key={id} href={`#${id}`}>
            {label}
          </Link>
        ))}
      </Box>

      <Section id="source-code" title="Source code">
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" } }}>
          {repos.map((r) => (
            <Paper key={r.name} variant="outlined" sx={{ p: 2.5, display: "flex", flexDirection: "column", borderColor: "primary.main", borderWidth: 2 }}>
              <Typography variant="h6" component="h3">
                {r.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {r.tag}
              </Typography>
              <Typography variant="body2" sx={{ flexGrow: 1 }}>
                {r.what}
              </Typography>
              <Box sx={{ mt: 2, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                <Button variant="contained" component="a" href={r.url} target="_blank" rel="noreferrer" startIcon={<GitHubIcon />}>
                  Open on GitHub
                </Button>
                {r.private && <Chip size="small" icon={<LockOutlinedIcon />} label="Private repository" />}
              </Box>
            </Paper>
          ))}
        </Box>
        {/* TODO(Давид): репозиторії приватні; підтвердити, чи доступ дається за запитом, або зробити їх публічними */}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          The repositories are private for now. Access for reviewers is available on request.{" "}
          More of my code is on{" "}
          <Link href={githubProfile} target="_blank" rel="noreferrer">
            my GitHub profile
          </Link>
          .
        </Typography>
      </Section>

      <Section id="overview" title="Overview">
        <Box sx={{ maxWidth: 820 }}>
          <Typography paragraph>
            ToolSnap tracks who holds which tool or vehicle. It is built for construction companies, mainly power and petrol tools and transport. A worker issues, returns or transfers an item in the mobile app and confirms it with photos, so the company has a record of every handover instead of paper lists.
          </Typography>
          <Typography paragraph>
            Photos are recognized by Gemini and compared with the item the worker chose. The server also checks where the action happened. Doubtful cases are not blocked: they are collected as attention flags for an administrator.
          </Typography>
          <Typography paragraph>
            Access is role based (owner, administrator, worker) and company data is isolated, which is covered by integration tests.
          </Typography>
          {/* TODO(Давид): підтвердити формулювання */}
          <Typography paragraph>
            The server and the admin panel were developed together with Bohdan Olenin.
          </Typography>
        </Box>
      </Section>

      <Section id="architecture" title="Architecture">
        <ArchitectureDiagram />
      </Section>

      <Section id="tech-stack" title="Tech stack">
        <TableContainer component={Paper} variant="outlined" sx={{ display: { xs: "none", sm: "block" } }}>
          <Table size="small" aria-label="Technologies by part of the system">
            <TableHead>
              <TableRow>
                <TableCell component="th" scope="col">Part</TableCell>
                <TableCell component="th" scope="col">Area</TableCell>
                <TableCell component="th" scope="col">Technologies and versions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {stack.flatMap((group) =>
                group.rows.map(([area, tech], i) => (
                  <TableRow key={group.part + area}>
                    {i === 0 && (
                      <TableCell component="th" scope="rowgroup" rowSpan={group.rows.length} sx={{ fontWeight: 700, verticalAlign: "top" }}>
                        {group.part}
                      </TableCell>
                    )}
                    <TableCell>{area}</TableCell>
                    <TableCell>{tech}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {/* На вузьких екранах таблиця замінюється списками. */}
        <Box sx={{ display: { xs: "block", sm: "none" } }}>
          {stack.map((group) => (
            <Box key={group.part} sx={{ mb: 2 }}>
              <Typography variant="h6" component="h3">{group.part}</Typography>
              <Box component="dl" sx={{ m: 0 }}>
                {group.rows.map(([area, tech]) => (
                  <Box key={area} sx={{ mt: 1 }}>
                    <Typography component="dt" variant="body2" fontWeight={700}>{area}</Typography>
                    <Typography component="dd" variant="body2" sx={{ m: 0 }}>{tech}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      <Section id="key-decisions" title="Key technical decisions">
        <Box component="ol" sx={{ pl: 3, maxWidth: 820 }}>
          {decisions.map((d) => (
            <Box component="li" key={d.title} sx={{ mb: 2 }}>
              <Typography fontWeight={700}>{d.title}</Typography>
              <Typography variant="body2">
                <strong>Why:</strong> {d.why}
              </Typography>
            </Box>
          ))}
        </Box>
      </Section>

      <Section id="usage-examples" title="Usage examples">
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Screenshots show demo data with fictional people. The admin panel is in English; the mobile app (Ukrainian and English UI) is shown in Ukrainian, captured on an Android emulator.
        </Typography>
        {!hasShots && (
          <Typography color="text.secondary">Screenshots are being added.</Typography>
        )}
        <Gallery title="Admin panel (browser)" shots={adminShots} />
        <Gallery title="Mobile app (Android)" shots={mobileShots} phone />
      </Section>

      <Section id="status" title="Status">
        <Box sx={{ maxWidth: 820 }}>
          <Typography fontWeight={700}>Working now</Typography>
          <Box component="ul" sx={{ pl: 3, mt: 0.5 }}>
            {status.works.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </Box>
          <Typography fontWeight={700}>In progress</Typography>
          <Box component="ul" sx={{ pl: 3, mt: 0.5 }}>
            {status.inProgress.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </Box>
        </Box>
      </Section>
    </Box>
  );
}
