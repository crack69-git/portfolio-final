import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavbarSection from "./Components/MainPage/NavbarSection";
import "animate.css";
import FooterSection from "./Components/MainPage/footerSection";
import { Bounce, ToastContainer } from "react-toastify";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ashu-Portfolio",
  description: "Ashutosh Portfolio",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <NavbarSection />

        <main className="flex-grow">{children}</main>
        <FooterSection />
        <ToastContainer
          position="top-center"
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss={false}
          draggable
          pauseOnHover={false}
          theme="dark"
          transition={Bounce}
        />
      </body>
    </html>
  );
}
