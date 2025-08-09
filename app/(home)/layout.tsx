
import Provider from "@/components/Provider";
import "../globals.css";
import {ThemeProvider} from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/Sidebar/AppSidebar";
import TopLoader from "@/components/TopLoader";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          >
            <SidebarProvider>
              <AppSidebar/>
               <SidebarTrigger/>
              <main className="w-full">
                <TopLoader/>
                 {children}
              </main>
            </SidebarProvider>
              
          <Toaster position="top-center"/>
          </ThemeProvider>
        </Provider>
      </body>
    </html>
  );
}
