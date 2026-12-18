import { Box, Typography } from "@mui/material";

import { urlFor, visibleShots } from "../content/screenshots";

function Placeholder({ file, phone }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        aspectRatio: phone ? "9 / 20" : "16 / 10",
        border: "2px dashed",
        borderColor: "text.secondary",
        color: "text.secondary",
        p: 1,
        textAlign: "center",
        fontFamily: "monospace",
        fontSize: 13,
        wordBreak: "break-all",
      }}
    >
      Missing: {file}
    </Box>
  );
}

function Shot({ shot, phone }) {
  const src = urlFor(shot.file);
  const dims = phone ? { width: 1080, height: 2400 } : { width: 1440, height: 900 };

  return (
    <Box component="figure" sx={{ m: 0 }}>
      {phone ? (
        <Box
          sx={{
            border: "8px solid",
            borderColor: "text.primary",
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "background.paper",
            maxWidth: 240,
            mx: "auto",
          }}
        >
          {src ? (
            <Box component="img" src={src} alt={shot.alt} loading="lazy" {...dims} sx={{ display: "block", width: "100%", height: "auto" }} />
          ) : (
            <Placeholder file={shot.file} phone />
          )}
        </Box>
      ) : (
        <Box sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1, overflow: "hidden" }}>
          {src ? (
            <Box component="img" src={src} alt={shot.alt} loading="lazy" {...dims} sx={{ display: "block", width: "100%", height: "auto" }} />
          ) : (
            <Placeholder file={shot.file} />
          )}
        </Box>
      )}
      <Typography component="figcaption" variant="body2" sx={{ mt: 1, textAlign: phone ? "center" : "left" }}>
        {shot.caption}
      </Typography>
    </Box>
  );
}

export default function Gallery({ title, shots, phone = false }) {
  const visible = visibleShots(shots);
  if (visible.length === 0) return null;

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" component="h3" gutterBottom>
        {title}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            sm: phone ? "repeat(2, 1fr)" : "1fr",
            md: phone ? "repeat(3, 1fr)" : "repeat(2, 1fr)",
          },
        }}
      >
        {visible.map((s) => (
          <Shot key={s.file} shot={s} phone={phone} />
        ))}
      </Box>
    </Box>
  );
}
