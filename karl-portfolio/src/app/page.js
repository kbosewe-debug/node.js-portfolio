import Link from "next/link";

export default function Home() {
  return (
    <main className="hero">
      <p className="welcome">WELCOME TO MY PORTFOLIO</p>

      <h1>
        Hi, I'm Karl.
        <br />I Build Digital Solutions.
      </h1>

      <p className="description">
        I'm an aspiring AI Automation Developer and Web Developer passionate
        about building modern websites and intelligent automation systems.
      </p>

      <div className="hero-buttons">
        <Link href="/projects" className="primary-btn">
          View My Projects
        </Link>

        <Link href="/contact" className="secondary-btn">
          Contact Me
        </Link>
      </div>
    </main>
  );
}
