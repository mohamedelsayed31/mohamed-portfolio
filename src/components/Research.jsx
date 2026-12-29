import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiCheckCircle, FiMaximize2, FiX } from "react-icons/fi";
import { SiIeee } from "react-icons/si";

// Paste research-showcase.css at the end of src/index.css.
const media = "/images/research/showcase/";
const conference = "International Conference on Intelligent Methods, Systems & Applications";

const papers = [
  {
    id: "wildfire",
    title:
      "A GIS-Aware Deployment-Optimized Wireless Sensor Network for Early Forest Fire Detection",
    description:
      "We used terrain maps to simulate sensor placement across 86.25 km² of forest. We then tested how quickly an Arduino prototype responded to fire indicators under controlled conditions.",
    illustration: "forest-network.webp",
    alt: "Illustration of connected sensors across forested hills near a small fire",
    certificate: "gis-participation-certificate.jpeg",
    ieee: "https://ieeexplore.ieee.org/document/11700383",
    doi: "10.1109/IMSA70415.2026.11700383",
    tags: ["Wireless Sensor Networks", "GIS", "IoT", "Arduino", "Flutter", "Optimization"],
    metrics: [
      { value: "95.11%", label: "Simulated coverage" },
      { value: "23.7%", label: "Fewer nodes vs. square grid" },
      { value: "0.82 s", label: "Avg. prototype response" },
    ],
  },
  {
    id: "activity",
    title:
      "Efficient Human Activity Recognition Using Magnitude-Enhanced Statistical Features and Extra Trees Ensemble",
    description:
      "We trained an Extra Trees classifier to identify six activities from accelerometer readings. SHAP analysis showed which features contributed most to its predictions.",
    illustration: "motion-sensing.webp",
    alt: "Illustration of a runner with motion sensor markers and signal traces",
    certificate: "har-participation-certificate.jpeg",
    ieee: "https://ieeexplore.ieee.org/document/11700373",
    doi: "10.1109/IMSA70415.2026.11700373",
    tags: ["Machine Learning", "Extra Trees", "WISDM", "UCI HAR", "SHAP", "Python"],
    metrics: [
      { value: "97.57%", label: "WISDM accuracy" },
      { value: "0.34 MB", label: "Approx. model size" },
      { value: "0.29 ms", label: "Inference per sample" },
    ],
  },
];

function Certificate({ paper }) {
  const viewer = useRef(null);
  const src = media + paper.certificate;
  const titleId = "rsc-certificate-" + paper.id;

  function preview(event) {
    // Keep normal link behavior for modified clicks and older browsers.
    if (
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      !viewer.current?.showModal
    ) return;
    event.preventDefault();
    viewer.current.showModal();
  }

  return (
    <>
      <a
        className="rsc-certificate"
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        aria-label={`View presentation certificate for ${paper.title}`}
        onClick={preview}
      >
        <img src={src} alt="" width="64" height="45" loading="lazy" />
        <span>Presentation certificate</span>
        <FiMaximize2 aria-hidden="true" />
      </a>

      <dialog
        ref={viewer}
        className="rsc-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current.close();
        }}
      >
        <div className="rsc-sheet">
          <div className="rsc-tools">
            <strong id={titleId}>Presentation certificate</strong>
            <a href={src} target="_blank" rel="noopener noreferrer">
              Open original <FiArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-label="Close certificate"
              onClick={() => viewer.current.close()}
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
          <img
            src={src}
            loading="lazy"
            alt={`IMSA 2026 certificate of participation for ${paper.title}`}
          />
        </div>
      </dialog>
    </>
  );
}

function Paper({ paper }) {
  const reduceMotion = useReducedMotion();
  const headingId = "rsc-" + paper.id;

  return (
    <article className={`rsc-paper rsc-paper--${paper.id}`} aria-labelledby={headingId}>
      <div className="rsc-art">
        <img
          className="rsc-illustration"
          src={media + paper.illustration}
          alt={paper.alt}
          width="1254"
          height="1254"
          loading="lazy"
          decoding="async"
        />
        <Certificate paper={paper} />
      </div>

      <div className="rsc-body">
        <div className="rsc-meta">
          <span className="rsc-conference" title={conference}>
            <SiIeee viewBox="0 8 24 8" aria-label="IEEE" role="img" />
            IMSA 2026
          </span>
          <span className="rsc-status">
            <FiCheckCircle aria-hidden="true" /> Published &amp; presented
          </span>
        </div>

        <h3 id={headingId}>{paper.title}</h3>
        <p className="rsc-description">{paper.description}</p>

        <ul className="rsc-tags" aria-label="Topics and technologies">
          {paper.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>

        <dl className="rsc-results" aria-label="Research results">
          {paper.metrics.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={reduceMotion ? false : { y: 6 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduceMotion ? 0 : 0.38, delay: i * 0.07 }}
            >
              <dt>{label}</dt>
              <dd>{value}</dd>
            </motion.div>
          ))}
        </dl>

        <div className="rsc-actions">
          <a
            className="rsc-xplore"
            href={paper.ieee}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${paper.title} on IEEE Xplore`}
          >
            View on IEEE Xplore <FiArrowUpRight aria-hidden="true" />
          </a>
          <a
            className="rsc-doi"
            href={`https://doi.org/${paper.doi}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>DOI</span> {paper.doi}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Research() {
  return (
    <section id="research" className="rsc-showcase" aria-labelledby="rsc-title">
      <div className="container">
        <div className="rsc-inner">
          <div className="rsc-heading">
            <div>
              <h2 id="rsc-title">Research &amp; <strong>Publications.</strong></h2>
              <p>Two peer-reviewed papers presented at IEEE IMSA 2026 in Giza, Egypt.</p>
            </div>
            <div className="rsc-school">
              <img
                src={media + "msa-cs.webp"}
                alt=""
                width="54"
                height="54"
                loading="lazy"
              />
              <div>
                <strong>MSA University</strong>
                <span>Faculty of Computer Science</span>
              </div>
            </div>
          </div>

          <div className="rsc-list">
            {papers.map((paper) => <Paper key={paper.id} paper={paper} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
