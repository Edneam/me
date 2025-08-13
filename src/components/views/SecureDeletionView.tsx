import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ShieldAlert, Trash2, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockFiles = [
  "failed_login_attempts.log",
  "temp_exploit_payload.exe",
  "decrypted_passwords.txt",
  "network_scan_results.xml",
  "social_engineering_notes.docx",
  "zero_day_research_v2_final.pdf",
];

const deletionLogs = [
  "Initializing secure wipe protocol...",
  "Overwriting sectors with random data (Pass 1/3)...",
  "Verification complete.",
  "Overwriting sectors with inverse data (Pass 2/3)...",
  "Verification complete.",
  "Overwriting sectors with zeros (Pass 3/3)...",
  "Final verification complete.",
  "Updating file allocation table...",
  "Deleting file records from MFT...",
  "Secure deletion process complete. Files are unrecoverable.",
];

export const SecureDeletionView = () => {
  const [files, setFiles] = useState(mockFiles);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logLines, setLogLines] = useState<string[]>([]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isDeleting && !isComplete) {
      const totalDuration = 5000; // 5 seconds for the whole process
      const interval = totalDuration / deletionLogs.length;

      deletionLogs.forEach((log, index) => {
        setTimeout(() => {
          setLogLines(prev => [...prev, log]);
          setProgress(((index + 1) / deletionLogs.length) * 100);
        }, index * interval);
      });

      timer = setTimeout(() => {
        setIsComplete(true);
        setFiles([]);
      }, totalDuration);
    }
    return () => clearTimeout(timer);
  }, [isDeleting, isComplete]);

  const handleSecureErase = () => {
    if (files.length > 0) {
      setIsDeleting(true);
    }
  };

  return (
    <div className="h-full w-full bg-[#111] text-green-400 font-mono flex flex-col p-4">
      <header className="flex items-center gap-3 pb-4 border-b border-green-400/20">
        <ShieldAlert className="h-8 w-8 text-red-500" />
        <div>
          <h2 className="text-xl font-bold text-red-500">Secure Deletion Chamber</h2>
          <p className="text-xs text-green-400/70">Files in this chamber will be permanently erased.</p>
        </div>
      </header>

      <div className="flex-1 flex gap-4 py-4 overflow-hidden">
        <div className="w-1/2 border-r border-green-400/20 pr-4 flex flex-col">
          <h3 className="text-lg mb-2 text-green-300">Files Pending Erasure:</h3>
          <div className="flex-1 overflow-y-auto bg-black/30 p-2 rounded-md">
            {files.length > 0 ? (
              files.map((file, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <Trash2 className="h-4 w-4 text-yellow-500" />
                  <span>{file}</span>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-green-400/60">
                <CheckCircle className="h-10 w-10 mb-2 text-green-500" />
                <p className="font-semibold">All files have been securely deleted.</p>
              </div>
            )}
          </div>
        </div>
        <div className="w-1/2 flex flex-col">
          <h3 className="text-lg mb-2 text-green-300">Deletion Log:</h3>
          <div className="flex-1 overflow-y-auto bg-black/30 p-2 rounded-md text-xs">
            {logLines.map((line, index) => (
              <p key={index} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                <span className="text-green-400/60 mr-2">{`> `}</span>{line}
              </p>
            ))}
            {isDeleting && !isComplete && <span className="bg-green-400 w-2 h-4 animate-pulse ml-1 inline-block"></span>}
          </div>
        </div>
      </div>

      <footer className="pt-4 border-t border-green-400/20 space-y-3">
        <Progress value={progress} className="h-2 [&>*]:bg-red-500 bg-red-500/20" />
        <Button
          onClick={handleSecureErase}
          disabled={isDeleting || files.length === 0}
          className={cn(
            "w-full bg-red-600 hover:bg-red-700 text-white font-bold border border-red-500",
            "disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed"
          )}
        >
          {isComplete ? 'Deletion Complete' : (isDeleting ? 'Erasing...' : 'Securely Erase Files')}
        </Button>
      </footer>
    </div>
  );
};