import React from "react";
import styles from "./styles.module.css";

type Domain = {
  title: string;
  description: string;
  status: "Active" | "In Progress" | "Coming Soon";
};

const domains: Domain[] = [
  {
    title: "Institutional Governance",
    description:
      "Executive Office, Constitution, Governance Framework and Decision Register.",
    status: "Active",
  },
  {
    title: "Institution Library",
    description:
      "Blueprint, North Star, Frameworks, Policies and Institutional Knowledge.",
    status: "Active",
  },
  {
    title: "Institutional Services",
    description:
      "Shared Housing Network, Apartment Matching and Collaborative Ownership.",
    status: "In Progress",
  },
  {
    title: "Community Development",
    description:
      "Members, Communities, Trust Networks and Community Chapters.",
    status: "Coming Soon",
  },
  {
    title: "Research & Innovation",
    description:
      "Housing Research, Innovation Lab, Policy Research and Future Initiatives.",
    status: "Coming Soon",
  },
  {
    title: "Strategic Partnerships",
    description:
      "Universities, Government, NGOs, Employers and Property Partners.",
    status: "Coming Soon",
  },
];

export default function InstitutionMasterMap() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1>Institution Master Map</h1>

        <p>
          The Shared-Living Institution exists to reduce the cost of urban
          living through trusted collaboration.
        </p>
      </section>

      <section className={styles.grid}>
        {domains.map((domain) => (
          <div key={domain.title} className={styles.card}>
            <h2>{domain.title}</h2>

            <p>{domain.description}</p>

            <span
              className={`${styles.badge} ${
                styles[domain.status.replace(/\s/g, "")]
              }`}
            >
              {domain.status}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}