"use client"; // Ensure this is treated as a client component

import React from "react";
import Link from "next/link"; // Link component to make breadcrumb items clickable

interface BreadcrumbProps {
  items: { label: string; href: string }[]; // Array of breadcrumb items with label and link
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <ul className="breadcrumb-list">
        {items.map((item, index) => (
          <li key={index} className="breadcrumb-item">
            {index < items.length - 1 ? (
              <Link href={item.href} className="breadcrumb-link">
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumb-current">{item.label}</span>
            )}
            {index < items.length - 1 && (
              <span className="breadcrumb-separator"> &gt; </span>
            )}
          </li>
        ))}
      </ul>

      <style jsx>{`
        .breadcrumb {
          font-size: 1rem;
          color: #555;
        }

        .breadcrumb-list {
          display: flex;
          list-style-type: none;
          padding: 0;
          margin: 0;
        }

        .breadcrumb-item {
          display: inline-flex;
          align-items: center;
        }

        .breadcrumb-link {
          color: #007bff;
          text-decoration: none;
        }

        .breadcrumb-link:hover {
          text-decoration: underline;
        }

        .breadcrumb-current {
          font-weight: bold;
        }

        .breadcrumb-separator {
          margin: 0 5px;
        }
      `}</style>
    </nav>
  );
};

export default Breadcrumb;
