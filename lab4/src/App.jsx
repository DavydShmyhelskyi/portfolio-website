import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./theme/ThemeProvider";
import RootLayout from "./layouts/RootLayout";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <RootLayout>
          <AppRoutes />
        </RootLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
} 
