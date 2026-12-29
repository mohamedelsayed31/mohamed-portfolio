import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiArrowUpRight,
  FiMapPin,
  FiMonitor,
  FiChevronDown,
} from "react-icons/fi";
import Reveal from "./Reveal";

const experiences = [
  {
    date: "Jul 2026 — Aug 2026",
    company: "Information Technology Institute",
    short: "ITI",
    logo: "/images/companies/iti.jpg",

    role: "Summer Training — Web Development using .NET",

    location: "Remote",
    mode: "Remote",

    description:
      "Gained hands-on experience developing web applications using C#, ASP.NET Core MVC, Entity Framework Core, SQL Server and Razor. Worked with CRUD operations, database integration, validation, authentication, RESTful APIs and MVC architecture.",

    skills: [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "Razor",
      "REST APIs",
    ],

    companyUrl: "https://iti.gov.eg/",
    companyLinkLabel: "Visit ITI",

    featured: true,
  },

  {
    date: "Aug 2026",
    company: "Western Desert Operating Petroleum Co.",
    short: "WEPCO",
    logo: "/images/companies/wepco.jpg",

    role: "Software Engineering & IT",

    location: "Alexandria, Egypt",
    mode: "On-site",

    description:
      "Gained practical exposure to Software Engineering and IT within the Oil & Gas industry. Learned how .NET technologies support internal enterprise applications and explored SAP integration across business processes. Also gained exposure to databases, infrastructure and WEPCO's Data Center operations.",

    skills: [
      ".NET",
      "SAP",
      "Enterprise Apps",
      "Databases",
      "Data Center",
    ],

    companyUrl: "https://www.wepco-eg.com/",
    companyLinkLabel: "Visit WEPCO",

    featured: true,
  },

  {
    date: "Aug 2026",
    company: "El Hamra Oil Company",
    short: "EL HAMRA OIL",
    logo: "/images/companies/elhamra.png",

    role: "Information & Communication Technology",

    location: "Alexandria, Egypt",
    mode: "On-site",

    description:
      "Acquired practical knowledge of enterprise IT infrastructure and network environments within the ICT Division. Gained exposure to servers, data centers, network racks, Cisco switches, Ethernet and fiber-optic connections, cable management, IT support, maintenance and troubleshooting.",

    skills: [
      "IT Infrastructure",
      "Cisco",
      "Networking",
      "Data Center",
      "IT Support",
    ],

    companyUrl: "https://www.eho.com.eg/",
    companyLinkLabel: "Visit El Hamra",
  },

  {
    date: "Jul 2026",
    company: "Suez Oil Processing Company",
    short: "SOPC",
    logo: "/images/companies/sopc.png",

    role: "Information Technology & Systems",

    location: "Suez, Egypt",
    mode: "Hybrid",

    description:
      "Gained exposure to petroleum operations and Occupational Health & Safety. Developed knowledge of IT infrastructure, networking, cloud services, cybersecurity and enterprise systems, alongside SQL, data processing, Oracle APEX, web development, SAP/ERP, Active Directory and Exchange.",

    skills: [
      "Networking",
      "Cloud",
      "Cybersecurity",
      "SQL",
      "Oracle APEX",
      "SAP",
      "Active Directory",
    ],

    companyUrl: "https://www.linkedin.com/company/sopco/",
    companyLinkLabel: "Company Profile",
  },

  {
    date: "Jun 2025 — Aug 2025",
    company: "Information Technology Institute",
    short: "ITI",
    logo: "/images/companies/iti.jpg",

    role: "Full Stack Web Development — PHP & Laravel",

    location: "Remote",
    mode: "Remote",

    description:
      "Completed Full Stack Web Development training with hands-on experience in Laravel, PHP, MySQL, AJAX and modern front-end technologies. Developed web applications including student enrollment, profile management and registration/login systems covering authentication, validation and database management.",

    skills: [
      "Laravel",
      "PHP",
      "MySQL",
      "AJAX",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    companyUrl: "https://iti.gov.eg/",
    companyLinkLabel: "Visit ITI",
  },

  {
    date: "Jul 2025",
    company: "Commercial International Bank",
    short: "CIB",
    logo: "/images/companies/cib.jpg",

    role: "Summer Intern — Green Leap Program",

    location: "Remote",
    mode: "Remote",

    description:
      "Completed CIB Summer Program 'The Green Leap', gaining exposure to sustainability, ESG principles, green initiatives and the banking and financial services industry.",

    skills: [
      "Banking",
      "Financial Services",
      "ESG",
      "Sustainability",
      "Green Initiatives",
    ],

    companyUrl: "https://www.cibeg.com/",
    companyLinkLabel: "Visit CIB",
  },

  {
    date: "Jun 2024 — Jul 2024",
    company: "El Hamra Oil Company",
    short: "EL HAMRA OIL",
    logo: "/images/companies/elhamra.png",

    role: "Information & Communication Technology",

    location: "Alexandria, Egypt",
    mode: "On-site",

    description:
      "Completed summer training within the ICT Division, gaining practical experience in IT support, hardware and software troubleshooting, networking fundamentals, system maintenance and technical problem-solving. The training also provided exposure to ICT operations within the Oil & Gas industry.",

    skills: [
      "IT Support",
      "Hardware",
      "Troubleshooting",
      "Networking",
      "System Maintenance",
    ],

    companyUrl: "https://www.eho.com.eg/",
    companyLinkLabel: "Visit El Hamra",
  },
];

// Keep all internships, grouped by the year in which they ended.
const experienceGroups = Object.entries(
  experiences.reduce((groups, experience) => {
    const year = experience.date.match(/\d{4}$/)?.[0] || "Other";
    (groups[year] ||= []).push(experience);
    return groups;
  }, {})
).sort(([a], [b]) => Number(b) - Number(a));

const organizationCount = new Set(experiences.map((item) => item.company)).size;

function ExperienceItem({ experience, id, expanded, onToggle }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const showLocation = experience.location !== experience.mode;
  const visibleSkills = experience.skills.slice(0, 4);
  const remainingSkills = experience.skills.slice(4);

  return (
    <motion.article
      className={`xt-card${expanded ? " xt-card--open" : ""}`}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="xt-card-main">
        <a
          href={experience.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="xt-logo"
          aria-label={`Visit ${experience.company}`}
        >
          {logoFailed ? (
            <span>{experience.short}</span>
          ) : (
            <img
              src={experience.logo}
              alt={`${experience.company} logo`}
              loading="lazy"
              decoding="async"
              onError={() => setLogoFailed(true)}
            />
          )}
        </a>

        <div className="xt-card-info">
          <h3>{experience.role}</h3>

          <a
            className="xt-company-name"
            href={experience.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {experience.company}
            <FiArrowUpRight aria-hidden="true" />
          </a>

          <div className="xt-skills">
            {visibleSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}

            {!expanded && remainingSkills.length > 0 && (
              <span
                className="xt-more-skills"
                title={remainingSkills.join(", ")}
              >
                +{remainingSkills.length}
              </span>
            )}

            {expanded &&
              remainingSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
          </div>
        </div>

        <div className="xt-card-side">
          <span className="xt-date">{experience.date}</span>

          <div className="xt-meta">
            <span className="xt-mode">
              <FiMonitor aria-hidden="true" />
              {experience.mode}
            </span>
            {showLocation && (
              <span>
                <FiMapPin aria-hidden="true" />
                {experience.location}
              </span>
            )}
          </div>

          <button
            type="button"
            className="xt-details-button"
            aria-expanded={expanded}
            aria-controls={`${id}-details`}
            aria-label={`${expanded ? "Hide" : "Show"} details for ${experience.role} at ${experience.company}`}
            onClick={onToggle}
          >
            {expanded ? "Hide details" : "View details"}
            <FiChevronDown aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.div
        className="xt-details"
        id={`${id}-details`}
        initial={false}
        animate={{
          height: expanded ? "auto" : 0,
          opacity: expanded ? 1 : 0,
        }}
        transition={{ duration: reduceMotion ? 0 : 0.25 }}
        aria-hidden={!expanded}
      >
        <div className="xt-details-inner">
          <p>{experience.description}</p>
        </div>
      </motion.div>
    </motion.article>
  );
}

function Experience() {
  const [openId, setOpenId] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="xp-timeline"
      id="experience"
      aria-labelledby="xp-timeline-title"
    >
      <div className="container">
        <Reveal>
          <header className="xt-header">
            <div className="xt-heading">
              <h2 id="xp-timeline-title">
                Professional <strong>Experience.</strong>
              </h2>

              <p>
                Software development, enterprise systems, IT infrastructure
                and industry training.
              </p>
            </div>

            <div className="xt-summary">
              <span><strong>{experiences.length}</strong> experiences</span>
              <span><strong>{organizationCount}</strong> organizations</span>
            </div>
          </header>
        </Reveal>

        <div className="xt-timeline">
          {experienceGroups.map(([year, items]) => (
            <div className="xt-year-group" key={year}>
              <div className="xt-year">
                <span className="xt-year-marker" aria-hidden="true" />
                <h3>{year}</h3>
              </div>

              <div className="xt-year-items">
                {items.map((experience, index) => {
                  const id = `xp-${year}-${index}`;

                  return (
                    <Reveal
                      key={id}
                      delay={reduceMotion ? 0 : Math.min(index * 0.055, 0.15)}
                    >
                      <ExperienceItem
                        experience={experience}
                        id={id}
                        expanded={openId === id}
                        onToggle={() =>
                          setOpenId((current) => current === id ? null : id)
                        }
                      />
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
