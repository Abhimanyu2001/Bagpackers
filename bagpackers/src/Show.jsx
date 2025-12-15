import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Stay from "./Stay";

const Show = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/api/listings/${id}`)
      .then((res) => res.json())
      .then((data) => setListing(data))
      .catch((err) => console.error("Error fetching listing:", err));
  }, [id]);

  if (!listing) return <p>Loading...</p>;


  const itineraryItems = listing.itrenary
    ? listing.itrenary.split(/Day\s*/).filter((item) => item.trim() !== "")
    : [];

  return (
   <div className="container py-4">
    <h3>Details of your tour</h3>

    {/* Show image */}
   {listing.image && (
  <div className="mb-3 d-flex justify-content-center">
    <img 
      src={listing.image} 
      alt={listing.title} 
      className="img-fluid rounded shadow-sm" 
      style={{ maxHeight: "300px", objectFit: "cover" }} 
    />
  </div>
)}
    

    <ul>
      <li><strong>Title:</strong> {listing.title}</li>
      <li><strong>Description:</strong> {listing.description}</li>
      <li><strong>Price:</strong> {listing.price}</li>
      <li><strong>Location:</strong> {listing.location}</li>
      <li><strong>Country:</strong> {listing.country}</li>
      <li><strong>Days:</strong> {listing.days}</li>
      <li><strong>Famous Places:</strong> {listing.famousplaces}</li>
    </ul>

    <h4 className="mt-4">Itinerary</h4>
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Day</th>
          <th>Plan</th>
        </tr>
      </thead>
      <tbody>
        {itineraryItems.map((item, index) => (
          <tr key={index}>
            <td>Day {index + 1}</td>
            <td>{item.trim()}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <button
      type="button"
      className="btn btn-warning mt-3"
      onClick={() => navigate("/")}
    >
      Back
    </button>
    <Stay/>
  </div>

  );
};

export default Show;
