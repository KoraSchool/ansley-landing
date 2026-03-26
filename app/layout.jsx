export const metadata = {
  title: "Ansley | AI Back Office for Concrete Contractors",
  description: "Ansley by Keystone Systems is the AI back office for concrete contractors — cutting, pouring, and finishing. We handle calls, quoting, invoicing, and collections so your team focuses on what actually makes money.",
  openGraph: {
    title: "Ansley | AI Back Office for Concrete Contractors",
    description: "Your office can't keep up with your trucks. Let Ansley run your back office.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
