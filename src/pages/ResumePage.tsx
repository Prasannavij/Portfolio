import { ArrowLeft, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "@/data/profile";

/** GitHub serves PDFs as plain downloads, so fetch the file and label it as a PDF to show it here. */
const loadPdf = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load the resume: ${response.status}`);
  return URL.createObjectURL(new Blob([await response.arrayBuffer()], { type: "application/pdf" }));
};

const ResumePage = () => {
  const [pdf, setPdf] = useState("");

  useEffect(() => {
    document.title = `Resume | ${profile.name}`;
    let objectUrl = "";
    let closed = false;
    loadPdf(profile.resumeFile)
      .then((url) => {
        objectUrl = url;
        if (closed) URL.revokeObjectURL(url);
        else setPdf(url);
      })
      .catch(() => {
        if (!closed) setPdf(profile.resumeFallback);
      });
    return () => {
      closed = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <main className="flex h-dvh flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 md:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} /> Portfolio
        </Link>
        <h1 className="sr-only">Resume of {profile.name}</h1>
        <a href={pdf || profile.resumeFallback} download="Prasanna_Vijayakumar_Resume.pdf" className="btn-primary">
          <Download size={16} /> Download
        </a>
      </header>
      {pdf ? (
        <iframe src={pdf} title={`Resume of ${profile.name}`} className="w-full flex-1 bg-muted" />
      ) : (
        <p role="status" className="p-8 text-center text-muted-foreground">Loading resume…</p>
      )}
    </main>
  );
};

export default ResumePage;
