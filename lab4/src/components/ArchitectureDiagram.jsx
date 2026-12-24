import { Box, Paper, Typography } from "@mui/material";

// Діаграма на CSS: перебудовується на вузьких екранах, без важких бібліотек.
function Node({ title, children, tone = "default" }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 1.5,
        flex: "1 1 200px",
        minWidth: 0,
        borderColor: tone === "external" ? "text.secondary" : "primary.main",
        borderStyle: tone === "external" ? "dashed" : "solid",
        borderWidth: 2,
      }}
    >
      <Typography variant="subtitle2" component="p" fontWeight={700}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {children}
      </Typography>
    </Paper>
  );
}

function Link({ children }) {
  return (
    <Typography
      variant="caption"
      component="p"
      color="text.secondary"
      sx={{ textAlign: "center", my: 0.5 }}
    >
      ↓ {children}
    </Typography>
  );
}

function Row({ children }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>{children}</Box>
  );
}

export default function ArchitectureDiagram() {
  return (
    <Box
      component="figure"
      sx={{ m: 0 }}
      aria-labelledby="architecture-caption"
    >
      <Box role="group" aria-label="ToolSnap architecture diagram">
        <Row>
          <Node title="Mobile app (Flutter)">Workers take, return and transfer tools; photos, location, PIN lock, local queue.</Node>
          <Node title="Admin panel (React)">Registers, reports, attention flags, import.</Node>
        </Row>
        <Link>REST API, JWT bearer</Link>
        <Row>
          <Node title="API server (ASP.NET Core)">Controllers, MediatR commands, EF Core. Applies migrations on start.</Node>
        </Row>
        <Link>EF Core / Npgsql and file storage</Link>
        <Row>
          <Node title="PostgreSQL">Business data plus the queue tables detection_jobs and notification_outbox.</Node>
          <Node title="Photo storage">Photo files on a disk volume; file metadata in PostgreSQL.</Node>
        </Row>
        <Link>workers poll the queues</Link>
        <Row>
          <Node title="Detection worker">Takes jobs, calls Gemini, saves the result.</Node>
          <Node title="Notifications worker">Sends outbox messages and retries failures.</Node>
        </Row>
        <Link>external services</Link>
        <Row>
          <Node title="Gemini API" tone="external">Recognizes tools on photos; compares damage photos on request from the API.</Node>
          <Node title="Firebase FCM" tone="external">Delivers push notifications to the phone.</Node>
        </Row>
      </Box>
      <Typography
        id="architecture-caption"
        component="figcaption"
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1.5 }}
      >
        Text version: the mobile app and the admin panel talk to one API. The API stores data in PostgreSQL and photos on disk. Two background workers read queue tables in the same database: one calls Gemini to recognize tools, the other sends push messages through FCM. The API itself calls Gemini only to compare damage photos on request. For local development the workers can also run inside the API process.
      </Typography>
    </Box>
  );
}
