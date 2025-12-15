import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Booking from "./Booking";

const Stay = () => {
  const { id } = useParams();
  const [stays, setStays] = useState([]);

  useEffect(() => {
    fetch(`/api/listings/${id}/stays`)
      .then((res) => res.json())
      .then((data) => setStays(data))
      .catch((err) => console.error("Error fetching stays:", err));
  }, [id]);

  return (
    <>
      <h4 className="mt-4">Available Stays</h4>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {stays.map((stay) => (
          <div className="col" key={stay._id}>
            <div className="card h-100">
              <img
                src={stay.images}
                className="card-img-top"
                alt={stay.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body booking">
                <h5 className="card-title">{stay.title}</h5>
                <p className="card-text">{stay.location}</p>
                <Booking/>
              </div>
              <div className="card-footer">
                <small className="text-body-secondary">
                  Price: ₹{stay.price}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Stay;
