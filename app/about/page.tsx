import Skills from "../components/Skills";
export default function AboutPage() {

  return (
    <section className="min-h-screen px-8 py-16">
      <h1 className="text-5xl font-bold mb-8">About Me</h1>

      <div className="max-w-3xl space-y-5 text-lg text-gray-700">
        <p>
          Hello! I am Reyanshi, a passionate developer
          learning modern web technologies.
        </p>

        <p>
          I enjoy building responsive websites,
          learning new frameworks, and solving problems.
        </p>

        <p>
          Currently, I am focusing on:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Next.js</li>
          <li>TypeScript</li>
          <li>React</li>
          <li>Tailwind CSS</li>
          <li>Backend Development</li>
        </ul>
        <Skills/>
      </div>
    </section>
  );
}