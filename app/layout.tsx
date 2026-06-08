import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Vault – Rotate API Keys Automatically Before They Expire",
  description: "Monitors API key expiration dates and automates rotation with zero downtime. Built for DevOps teams and SaaS companies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="67b809d2-8b8f-41b1-9470-50fb2f7f3761"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
