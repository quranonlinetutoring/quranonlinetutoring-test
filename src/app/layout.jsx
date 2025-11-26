import { Inter } from "next/font/google";
import WhatsappFloating from "../components/WhatsappFloating";
import NotificationComponent from "../components/notify";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import TawkTo from "../components/TawkChat";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ToastProvider } from "../components/ToastProvider";
import TopNavbar from "../components/TopNavbar";

const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "Quran Online Tutoring",
  description: "Learn Quran online with expert tutors at your convenience",
};

export default function RootLayout({ children }) {
  return ( 
    <html lang="en">
      <head>
        <GoogleTagManager gtmId="GTM-NB8PQTP" />
      </head> 
      <body className={inter.className}>
        <TopNavbar/>
          <Navbar />
          {children}
          <ToastProvider />
          <TawkTo />
          <WhatsappFloating />
          <Footer />
          <NotificationComponent />
      </body>
    </html> 
  );
}