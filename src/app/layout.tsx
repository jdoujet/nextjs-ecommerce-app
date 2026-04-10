import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kameleoon store demo",
  description: "A premium shopping experience built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              // Duration in milliseconds to wait while the Kameleoon application file is loaded
              var kameleoonLoadingTimeout = 750;

              window.kameleoonQueue = window.kameleoonQueue || [];
              window.kameleoonStartLoadTime = Date.now();
              if (! document.getElementById("kameleoonLoadingStyleSheet") && ! window.kameleoonDisplayPageTimeOut)
              {
                  var kameleoonS = document.getElementsByTagName("script")[0];
                  var kameleoonCc = "html::after { content: ''; position: fixed; inset: 0; background: #fff; z-index: 2147483647; }";
                  var kameleoonStn = document.createElement("style");
                  kameleoonStn.type = "text/css";
                  kameleoonStn.id = "kameleoonLoadingStyleSheet";
                  if (kameleoonStn.styleSheet)
                  {
                      kameleoonStn.styleSheet.cssText = kameleoonCc;
                  }
                  else
                  {
                      kameleoonStn.appendChild(document.createTextNode(kameleoonCc));
                  }
                  kameleoonS.parentNode.insertBefore(kameleoonStn, kameleoonS);
                  window.kameleoonDisplayPage = function(fromEngine)
                  {
                      if (!fromEngine)
                      {
                          window.kameleoonTimeout = true;
                      }
                      if (kameleoonStn.parentNode)
                      {
                          kameleoonStn.parentNode.removeChild(kameleoonStn);
                      }
                  };
                  window.kameleoonDisplayPageTimeOut = window.setTimeout(window.kameleoonDisplayPage, kameleoonLoadingTimeout);
              }
            `,
          }}
        />
        <script type="text/javascript" src="//5lsq5at2su.kameleoon.io/engine.js" async fetchPriority="high"></script>
      </head>
      <body>
        <CartProvider>
          <Navbar />
          <div className="page-wrapper">
            {children}
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
