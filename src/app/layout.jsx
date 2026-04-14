import Navbar from './components/utilities/Navbar'
import "./globals.css"
import { Gabarito } from 'next/font/google' 

const gabarito = Gabarito({
 subsets: ["latin"]
});

export const metadata = {
  title: "AnimeGuh",
  description: "Website dari Teguh untuk Indonesia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${gabarito.className} bg-gray-900 text-white`} suppressHydrationWarning={true}>
            <Navbar/>
        {children}

      </body>
    </html>
  );
}
