export const metadata = {
  title: "Thinking in React Lab",
  description: "Searchable and filterable product table built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
