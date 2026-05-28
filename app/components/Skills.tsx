const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git",
];

export default function Skills() {
  return (
    <section
      style={{
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          marginBottom: "30px",
        }}
      >
        My Skills
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill}
            style={{
              backgroundColor: "black",
              color: "white",
              padding: "15px 25px",
              borderRadius: "30px",
              fontSize: "18px",
            }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}