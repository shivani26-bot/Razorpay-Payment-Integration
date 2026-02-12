"use client"; // Make this a Client Component

import React from "react";

// Defining the props for the Card component
interface CardProps {
  image?: string;
  courseName: string;
  description: string;
  price: number;
  onPayment: (price: number, itemName: string) => void;
}

const Card: React.FC<CardProps> = ({
  image,
  courseName,
  description,
  price,
  onPayment,
}) => {
  // Function to handle Buy Now button click

  return (
    <div className="card">
      <img src={image} alt={courseName} className="card-image" />
      <div className="card-body">
        <h3 className="course-name">{courseName}</h3>
        <p className="description">{description}</p>
        <div className="price">${price}</div>
        <button
          className="buy-now"
          onClick={() => onPayment(price, courseName)}
        >
          Buy Now
        </button>
      </div>

      <style jsx>{`
        .card {
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          width: 300px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .card-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .card-body {
          padding: 20px;
          text-align: center;
        }

        .course-name {
          font-size: 1.5rem;
          margin: 10px 0;
          font-weight: bold;
        }

        .description {
          font-size: 1rem;
          color: #555;
          margin: 10px 0;
        }

        .price {
          font-size: 1.2rem;
          color: #007bff;
          font-weight: bold;
          margin: 10px 0;
        }

        .buy-now {
          padding: 10px 20px;
          background-color: #28a745;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.3s;
        }

        .buy-now:hover {
          background-color: #218838;
        }
      `}</style>
    </div>
  );
};

export default Card;
