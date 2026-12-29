import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  FiArrowUpRight,
  FiMapPin,
  FiBookOpen,
  FiCode,
  FiCalendar,
} from "react-icons/fi";
import Reveal from "./Reveal";

const focusAreas = [
  "Software Engineering",
  "Full-Stack Development",
  "Backend Development",
  "REST APIs",
  "Database Design",
];

// Counts reflect the seven experiences and six projects discussed for the portfolio.
const stats = [
  { value: "7", label: "Experiences", href: "#experience" },
  { value: "6", label: "Projects", href: "#projects" },
  { value: "2", label: "IEEE Papers", href: "#research" },
  { value: "2027", label: "Graduation" },
];

const profileInfo = [
  {
    icon: FiBookOpen,
    label: "Education",
    title: "B.S. Computer Science",
    detail: "Software Engineering — MSA University",
  },
  {
    icon: FiMapPin,
    label: "Location",
    title: "Alexandria, Egypt",
    detail: "Open to remote & on-site opportunities",
  },
  {
    icon: FiCalendar,
    label: "Graduation",
    title: "July 2027",
    detail: "Expected graduation",
  },
  {
    icon: FiCode,
    label: "Current Focus",
    title: "Full-Stack Development",
    detail: ".NET · React · APIs · Databases",
  },
];

function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="about-spotlight" id="about" aria-labelledby="as-title">
      <div className="container">
        <Reveal>
          <header className="as-heading">
            <h2 id="as-title">About <strong>Me.</strong></h2>
            <p>
              Software Engineering student building reliable,
              scalable and meaningful digital products.
            </p>
          </header>
        </Reveal>

        <div className="as-layout">
          <Reveal>
            <motion.div
              className="as-profile as-panel"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25 }}
            >
              <div className="as-photo">
                <img
                  src="/images/profile.jpeg"
                  alt="Mohamed Elsayed"
                  loading="lazy"
                  decoding="async"
                />
                <div className="as-availability">
                  <span aria-hidden="true" />
                  Available for opportunities
                </div>
              </div>

              <div className="as-profile-content">
                <h3>Mohamed Elsayed</h3>
                <p>Software Engineering Student · Full-Stack Developer</p>

                <div className="as-socials">
                  <motion.a
                    href="https://www.linkedin.com/in/mohamed-elsayed-444003298/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="as-social as-linkedin"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                  >
                    <FaLinkedinIn aria-hidden="true" />
                    LinkedIn
                    <FiArrowUpRight aria-hidden="true" />
                  </motion.a>
                  <motion.a
                    href="https://github.com/mohamedelsayed31"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="as-social as-github"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                  >
                    <FaGithub aria-hidden="true" />
                    GitHub
                    <FiArrowUpRight aria-hidden="true" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </Reveal>

          <div className="as-right">
            <Reveal delay={reduceMotion ? 0 : 0.05}>
              <div className="as-intro as-panel">
                <h3>Hello, I'm Mohamed.</h3>

                <p>
                  I'm a <strong>Computer Science student at MSA University</strong>,
                  specializing in Software Engineering. I build full-stack
                  applications using ASP.NET Core, React, Laravel, PHP, Node.js
                  and modern relational and NoSQL databases.
                </p>

                <p>
                  My interests span scalable backend systems, API design and
                  maintainable software architecture. Through projects, internships
                  and academic research, I combine practical development with
                  a strong engineering foundation.
                </p>

                <div className="as-focus">
                  {focusAreas.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            </Reveal>

            <div className="as-stats">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={reduceMotion ? 0 : index * 0.04}>
                  {stat.href ? (
                    <motion.a
                      href={stat.href}
                      className="as-stat"
                      whileHover={reduceMotion ? undefined : { y: -3 }}
                    >
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </motion.a>
                  ) : (
                    <motion.div
                      className="as-stat"
                      whileHover={reduceMotion ? undefined : { y: -3 }}
                    >
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </motion.div>
                  )}
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="as-info as-panel">
                {profileInfo.map(({ icon: Icon, label, title, detail }) => (
                  <div className="as-info-item" key={label}>
                    <div className="as-info-icon">
                      <Icon aria-hidden="true" />
                    </div>
                    <div className="as-info-text">
                      <span>{label}</span>
                      <strong>{title}</strong>
                      <p>{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
