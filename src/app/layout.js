import "./globals.css"; // ← must be here
import Navbar from './components/layout/NavBar';
import Footer from './components/layout/Footer';
import FloatingButtons from "./components/sections/FloatingButton";
export const metadata = {
  title: "Asbestos Removal Manchester | Axel Asbestos Removal Ltd",
  description:
    "Looking for asbestos removal in Manchester? Axel Asbestos Removal Ltd offers safe, certified asbestos disposal for residential and commercial properties. Get a free quote!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,300;6..12,400;6..12,500;6..12,600;6..12,700;6..12,800;6..12,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans text-navy">
        <Navbar/>
       
        {children}
        <Footer />
         <FloatingButtons />
        
      </body>
    </html>
  );
}