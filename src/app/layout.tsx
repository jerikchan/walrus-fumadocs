import "@/app/global.css";
import { RootProvider } from "fumadocs-ui/provider";
import { AskWalrusWidget } from "@/components/ask-walrus-widget";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen font-sans">
        <RootProvider search={{ enabled: false }}>
          {children}
          <AskWalrusWidget />
        </RootProvider>
      </body>
    </html>
  );
}
