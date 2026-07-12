import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

import SectionBorder from "@/components/SectionBorder";
import Container from "../components/Container";
import { ThemeProvider } from "@/hooks/useTheme";
import { TooltipProvider } from "@/components/ui/tooltip";
import ReactLenis from "lenis/react";
import Navbar from "@/components/Navbar";
import DiagonalPattern from "@/components/DiagonalPattern";
import Footer from "@/components/Footer";
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from "@/config/resume";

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
            <div className="relative mx-auto max-w-4xl">
              <DiagonalPattern side="left" />
              <DiagonalPattern side="right" />

              <Container className="py-16">
                <div className="space-y-8">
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

                  <div className="space-y-3 text-center mt-14">
                    <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">
                      Resume
                    </h1>
                  </div>

                  <SectionBorder className="mt-6" />

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={RESUME_PDF_PATH}
                      download={RESUME_DOWNLOAD_NAME}
                      className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm
                                 bg-foreground text-background hover:opacity-90 transition"
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                    <a
                      href={RESUME_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm
                                 text-muted-foreground hover:bg-accent hover:text-foreground transition"
                    >
                      <FileText className="h-4 w-4" />
                      Open in new tab
                    </a>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-border bg-muted/30">
                    <iframe
                      src={`${RESUME_PDF_PATH}#toolbar=0`}
                      title="Kumar Nirupam Resume"
                      className="h-[75vh] w-full bg-white"
                    />
                  </div>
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
