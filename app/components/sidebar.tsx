import Link from "next/link";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "220px",
        height: "100vh",
        backgroundColor: "#111",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>Dashboard</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginTop: "30px",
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
    </aside>
  );
}