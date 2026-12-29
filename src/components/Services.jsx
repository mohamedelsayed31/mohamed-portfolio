import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "./Reveal";

const services = [
  {
    title: "Backend Development",
    image: "/images/services/backend-development.png",
    imagePosition: "center 38%",
    description:
      "Designing secure and scalable backend systems, REST APIs, authentication flows, business logic and database integrations.",
    technologies: ["ASP.NET Core", "EF Core", "C#", "Node.js", "Laravel", "SQL Server"],
  },
  {
    title: "Full-Stack Development",
    image: "/images/services/fullstack-development.png",
    imagePosition: "center 35%",
    description:
      "Building complete web applications by combining modern user interfaces with reliable backend services and databases.",
    technologies: ["React", "JavaScript", "TypeScript", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    title: "Software Engineering",
    image: "/images/services/software-engineering.png",
    imagePosition: "center 40%",
    description:
      "Creating maintainable software using clean architecture, OOP, MVC, design principles, debugging and version control.",
    technologies: ["Clean Architecture", "OOP", "MVC", "Git", "Design Patterns"],
  },
];

function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="expertise-studio" id="services" aria-labelledby="sx-title">
      <div className="container">
        <Reveal>
          <header className="sx-heading">
            <h2 id="sx-title">Services &amp; <strong>Expertise.</strong></h2>
            <p>
              Scalable architecture, maintainable code and reliable digital experiences.
            </p>
          </header>
        </Reveal>

        <div className="sx-grid">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={reduceMotion ? 0 : index * 0.07}>
              <motion.article
                className="sx-card"
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.25 }}
              >
                <div className="sx-media">
                  <img
                    src={service.image}
                    alt={`${service.title} illustration`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: service.imagePosition }}
                  />
                </div>

                <div className="sx-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="sx-technologies">
                    {service.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="sx-cta">
            <div>
              <h3>From idea to working software.</h3>
              <p>Frontend, backend, APIs and databases — built to work together.</p>
            </div>
            <motion.a
              href="#contact"
              whileHover={reduceMotion ? undefined : { x: 3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Let's Talk <FiArrowUpRight aria-hidden="true" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Services;
