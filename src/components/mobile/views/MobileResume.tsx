import { FileText, Download, ExternalLink } from "lucide-react";

export const MobileResume = () => {
  const resumeUrl = "/Chethas-dileep.pdf";
  // Using Google Docs Viewer for better mobile rendering
  const viewerUrl = `https://docs.google.com/gview?url=${window.location.origin}${resumeUrl}&embedded=true`;

  return (
    <div className="h-full w-full bg-[#1c1c1e] flex flex-col relative overflow-hidden">
      {/* Header Actions */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#1c1c1e] border-b border-white/10 z-10">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-400" />
          Resume
        </h2>
        <a 
          href={resumeUrl} 
          download 
          className="p-2 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-colors"
        >
          <Download className="w-4 h-4" />
        </a>
      </div>

      {/* PDF Viewer Container */}
      <div className="flex-1 w-full bg-white relative">
        {/* We use an object tag for native support first, fallback to Google Docs */}
        <object
          data={resumeUrl}
          type="application/pdf"
          className="w-full h-full"
        >
          <div className="h-full w-full flex flex-col items-center justify-center bg-[#1c1c1e] text-center p-8 space-y-6">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
              <FileText className="w-10 h-10 text-white/50" />
            </div>
            <div>
              <p className="text-white/80 font-medium mb-2">Preview not available</p>
              <p className="text-white/40 text-sm">Your browser doesn't support embedded PDFs.</p>
            </div>
            <a 
              href={resumeUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm"
            >
              Open Resume
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </object>
      </div>
    </div>
  );
};
