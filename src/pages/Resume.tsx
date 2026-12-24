import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

import SectionBorder from "@/components/SectionBorder";
import Container from "../components/Container";
import { ThemeProvider } from "@/hooks/useTheme";
import { TooltipProvider } from "@/components/ui/tooltip";
import ReactLenis from "lenis/react";
import Navbar from "@/components/Navbar";
import DiagonalPattern from "@/components/DiagonalPattern";
import Footer from "@/components/Footer";
import { RESUME_VIEW_URL } from "@/config/resume";
import ResumePreview from "@/components/ResumePreview";

function ResumePage() {
  useSEO({
    title: "Resume - Kumar Nirupam | Full Stack Developer",
    description:
      "View and download Kumar Nirupam's resume — full stack developer specializing in React, TypeScript, and modern web technologies.",
    keywords:
      "Kumar Nirupam, Resume, CV, Full Stack Developer, Software Engineer",
    url: "https://kumarnirupam.dev/resume",
    type: "website",
  });

  const navigate = useNavigate();

  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <TooltipProvider>
        <ReactLenis root>
          <div
            className="min-h-screen transition-colors duration-300 relative"
            style={{ fontFamily: "var(--font-hk-grotesk)" }}
          >
            <Navbar />
            <div className="relative mx-auto max-w-6xl">
              <DiagonalPattern side="left" />
              <DiagonalPattern side="right" />

              <Container className="py-10 lg:py-12">
                <div className="space-y-6">
                  <div className="absolute left-4 top-20 z-20">
                    <button
                      onClick={() => navigate(`/`)}
                      className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm
                                text-muted-foreground hover:bg-accent hover:text-foreground transition"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  </div>

                  <div className="space-y-3 text-center mt-10">
                    <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">
                      Resume
                    </h1>
                  </div>

                  <SectionBorder className="mt-4" />
                  <ResumePreview
                    embedUrl={RESUME_VIEW_URL.replace("/view", "/preview")}
                    className="overflow-hidden rounded-xl border border-border bg-muted/30 p-0"
                  />
                </div>
              </Container>
            </div>
            <Footer />
          </div>
        </ReactLenis>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default ResumePage;
