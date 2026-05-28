import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Sidebar from "./components/sidebar";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <div
          style={{
            display: "flex",
          }}
        >
          <Sidebar />

          <main
            style={{
              padding: "20px",
              flex: 1,
            }}
          >
            {children}
          </main>
        </div>

        <Footer />
      </body>
    </html>
  );
}