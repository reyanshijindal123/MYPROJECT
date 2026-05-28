import Link from "next/link";
import DarkMode from "./Darkmode";
import Skills from "./Skills";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px",
        backgroundColor: "black",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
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
      </div>

      <DarkMode />
    </nav>
  );
}