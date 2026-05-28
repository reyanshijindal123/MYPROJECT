import Link from "next/link";
export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        backgroundColor: "black",
      }}
    >
      <Link href="/" style={{ color: "white" }}>
        Home
      </Link>

      <Link href="/about" style={{ color: "white" }}>
        About
      </Link>

      <Link href="/projects" style={{ color: "white" }}>
        Projects
      </Link>

      <Link href="/contact" style={{ color: "white" }}>
        Contact
      </Link>
    </nav>
  );
}