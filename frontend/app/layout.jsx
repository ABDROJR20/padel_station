import { BookingsProvider } from "@/context/BookingsContext";
import { ExpensesProvider } from "@/context/ExpensesContext";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata = {
  title: "Padel Station",
  description: "Admin Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <BookingsProvider>
            <ExpensesProvider>
              {children}
              <Toaster position="top-right" />
            </ExpensesProvider>
          </BookingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

