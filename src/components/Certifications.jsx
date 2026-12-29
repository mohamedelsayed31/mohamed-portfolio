import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiFileText, FiShield, FiAward } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa6";
import Reveal from "./Reveal";

const credentials = [
  {
    title: "Full Stack Web Development Diploma",
    issuer: "Telecom Egypt (WE)",
    category: "Full-stack development",
    detail: "200 hours · React, PHP & Laravel",
    date: "Jul 2025 – Mar 2026",
    image: "/images/certifications/we_php.png",
    imageType: "certificate",
    certificate: "/certificates/we-full-stack-web-development-certificate.pdf",
    accent: "we",
  },
  {
    title: "Project Management Fundamentals",
    issuer: "IBM SkillsBuild",
    category: "Project management",
    date: "Dec 2026",
    image: "/images/certifications/ibm-project-management.png",
    imageType: "badge",
    credential: "https://www.credly.com/badges/f21fb18e-c948-4070-a8a2-18f2259b4997/public_url",
    certificate: "/certificates/ibm-project-management.pdf",
    accent: "ibm",
  },
  {
    title: "Responsible Innovation and Trustworthy AI",
    issuer: "SAS",
    category: "Artificial intelligence",
    date: "Aug 2025",
    image: "/images/certifications/sas-data-science-learn.png",
    imageType: "badge",
    credential: "https://www.credly.com/badges/b6f92f4e-e6cf-4b2c-a6e9-4fd0471775e0/linked_in_profile",
    accent: "sas",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity",
    image: "/images/certifications/cisco-introduction-cybersecurity.png",
    imageType: "badge",
    credential: "https://www.credly.com/badges/8587cd2f-c8e7-476c-a9bb-d31320d1e93d/linked_in_profile",
    accent: "cisco",
  },
];

const linkedinUrl =
  "https://www.linkedin.com/in/mohamed-elsayed-444003298/details/certifications/";

function CredentialCard({ item }) {
  const [imageFailed, setImageFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={`fc-card fc-${item.accent}`}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.25 }}
    >
      <div className={`fc-media fc-media--${item.imageType}`}>
        {!imageFailed ? (
          <img
            src={item.image}
            alt={item.issuer + " credential"}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="fc-fallback">
            <FiAward aria-hidden="true" />
            <span>{item.issuer}</span>
          </div>
        )}
      </div>

      <div className="fc-content">
        <span className="fc-category">{item.category}</span>

        <h3>{item.title}</h3>

        <p className="fc-issuer">{item.issuer}</p>

        {(item.detail || item.date) && (
          <div className="fc-meta">
            {item.detail && <span>{item.detail}</span>}
            {item.date && <span>{item.date}</span>}
          </div>
        )}

        <div className="fc-actions">
          {item.credential && (
            <a
              className="fc-action fc-action--primary"
              href={item.credential}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${item.title} on Credly`}
            >
              <FiShield aria-hidden="true" />
              <span>Verify Credential</span>
              <FiArrowUpRight aria-hidden="true" className="fc-arrow" />
            </a>
          )}
          {item.certificate && (
            <a
              className={`fc-action ${item.credential ? "fc-action--secondary" : "fc-action--primary"}`}
              href={item.certificate}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.title} certificate (PDF)`}
            >
              <FiFileText aria-hidden="true" />
              <span>View Certificate</span>
              <FiArrowUpRight aria-hidden="true" className="fc-arrow" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function Certifications() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="featured-credentials" id="certifications" aria-labelledby="fc-title">
      <div className="container">
        <Reveal>
          <header className="fc-heading">
            <span className="fc-eyebrow">Continuous learning</span>
            <h2 id="fc-title">Featured <strong>Credentials.</strong></h2>
            <p>
              Selected certifications that complement my software
              engineering journey.
            </p>
          </header>
        </Reveal>

        <div className="fc-grid">
          {credentials.map((item, index) => (
            <Reveal key={item.title} delay={reduceMotion ? 0 : index * 0.07}>
              <CredentialCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="fc-footer">
            <motion.a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fc-linkedin"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <FaLinkedinIn aria-hidden="true" />
              <span>View All Certifications</span>
              <FiArrowUpRight aria-hidden="true" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Certifications;
