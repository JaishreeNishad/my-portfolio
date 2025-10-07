import Footer from "@/components/Footer";
import "./globals.css"; // or your CSS file
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Portfolio",
  description: "My Portfolio Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
