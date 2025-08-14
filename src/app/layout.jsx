import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

import Footer from "@/components/Footer";
import RecntlyAdded from "@/components/home/RecntlyAdded";
import { Toaster } from "@/components/ui/sonner"


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
       <Header />
      
        {children}
       
        <Toaster/>

        <Footer/>
      </body>
    </html>
  );
}
