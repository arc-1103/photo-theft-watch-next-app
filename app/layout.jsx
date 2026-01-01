export const metadata = {
  title: "Photographer Theft Watch",
  description: "Portrait photographers can check where their subjects' images are reused without permission.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
