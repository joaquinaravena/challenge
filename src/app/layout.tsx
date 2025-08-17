import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeRegistry } from "@/providers/ThemeProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "./components/home/Header";
import Footer from "./components/home/Footer";

export const metadata: Metadata = {
  title: "Sterling Keep",
  description:
    "Sterling Keep is a platform for sharing your thoughts and ideas with the community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <ThemeRegistry>
          <AuthProvider>
            <div
              style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Header />
              <main style={{ flex: 1 }}>{children}</main>
              <Footer />
            </div>
          </AuthProvider>
        </ThemeRegistry>
        <SpeedInsights />
      </body>
    </html>
  );
}
