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
    <section className="py-16 px-8 bg-white">
      <h2 className="text-4xl font-bold text-center mb-10">
        My Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-black text-white px-6 py-3 rounded-full"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}