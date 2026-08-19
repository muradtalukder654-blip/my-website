import "./globals.css";

export const metadata = {
  title: "LUMINA — Women's Fashion",
  description: "Women's dress online store"
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}