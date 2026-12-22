import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
export const metadata = {
  icons: {
    icon: {
      url: (process.env.PAGES_PATH || "") + "/em.svg",
      type: "image/svg+xml",
      sizes: "any",
    },
  },
  title: "ExpectMatch — AI Shopping & Buyer Protection",
  description:
    "Compare prices, verify claims and find products that match your needs. Interactive demo.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
