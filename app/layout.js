export const metadata = {
  title: 'Hair Oil Collection',
  description: 'Premium natural hair oil bottles',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
