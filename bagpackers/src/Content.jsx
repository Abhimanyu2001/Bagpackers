import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GiPalmTree, GiGymBag } from "react-icons/gi";
import ContentSpinner from "./ContentSpinner";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Content = () => {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [daysCount, setDaysCount] = useState("");
  const [answer, setAnswer] = useState("");
  const [parsedAnswer, setParsedAnswer] = useState([]);
  const [loading, setLoading] = useState(false);


  async function generateAnswer() {
    if (!destination || !date || !daysCount || Number(daysCount) < 1) {
  toast.error("⚠️ Please enter destination, date, and number of days");
  return;
}


    setLoading(true);
    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Plan a detailed travel itinerary for ${destination}, starting from ${date}, lasting for ${daysCount} days.
                    Break it down **day by day** with:
                    - Activities
                    - Food
                    - Sightseeing
                    - Budget for the day

                    Make sure to also include a final **return journey back to home**.
                    The entire answer must not exceed 250 words.
                    Provide the response in this format:
                    Day X: [title]
                    Details: [activities, food, sightseeing...]
                    Budget: [amount]`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      console.log("Gemini Response:", data);

      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response text received.";

      setAnswer(text);

    
      const days = text.split(/Day\s+\d+:/i).slice(1);
      const parsed = days.map((dayText, idx) => {
        const detailsMatch = dayText.match(/Details:(.*?)(Budget:|$)/s);
        const budgetMatch = dayText.match(/Budget:\s*(.*)/);

        return {
          day: `Day ${idx + 1}`,
          details: detailsMatch ? detailsMatch[1].trim() : "",
          budget: budgetMatch ? budgetMatch[1].trim() : "Not specified",
        };
      });

      setParsedAnswer(parsed);
    } catch (error) {
      console.error("Error generating itinerary:", error);
      setAnswer("Failed to generate itinerary.");
    } finally {
      setLoading(false);
    }
  }

  const handleDestination = (event) => setDestination(event.target.value);
  const handleDate = (event) => setDate(event.target.value);
  const handleDaysCount = (event) => setDaysCount(event.target.value);

  useEffect(() => {
    fetch("/api/listings")
      .then((res) => res.json())
      .then((data) => setListings(data))
      .catch((err) => console.error("Error fetching listings:", err));
  }, []);

  return (
    <div className="container py-4">
      <center>
        <h3 className="headers">
          Tell us more about your trip.. <GiPalmTree /> <GiGymBag />
        </h3>

        <div className="input-group mb-3 d-flex align-items-center">
          <input
            type="text"
            className="form-control"
            placeholder="Where do you want to go?"
            onChange={handleDestination}
            value={destination}
            disabled={loading}
          />
          <input
            type="date"
            className="form-control ms-2"
            onChange={handleDate}
            value={date}
            disabled={loading}
          />
          
          <input
            type="number"
            className="form-control ms-2"
            placeholder="No. of days"
            onChange={handleDaysCount}
            value={daysCount}
            disabled={loading}
          />
          <button
            className="btn btn-danger ms-2"
            onClick={generateAnswer}
            disabled={loading}
          >
            {loading ? "Generating..." : "Plan Your Journey"}
          </button>
        </div>

        {loading && (
          <div className="mt-4">
            <ContentSpinner />
            <p>Generating your itinerary...</p>
          </div>
        )}

        {!loading && parsedAnswer.length > 0 ? (
          <table className="table table-bordered mt-4 text-start">
            <thead className="table-dark">
              <tr>
                <th>Day</th>
                <th>Details</th>
                <th>Budget</th>
              </tr>
            </thead>
            <tbody>
              {parsedAnswer.map((day, idx) => (
                <tr key={idx}>
                  <td>{day.day}</td>
                  <td>{day.details}</td>
                  <td>{day.budget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          !loading && answer && <p className="mt-3">{answer}</p>
        )}


      </center>

      <div className="row g-4 mt-4">
        {listings.map((listing) => (
          <div className="col-md-4" key={listing._id}>
            <div className="card h-100">
              {listing.image && (
                <img
                  src={listing.image}
                  className="card-img-top"
                  alt={listing.title}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{listing.title}</h5>
                <p className="card-description">{listing.description}</p>
                <p className="card-location">
                  {listing.location}, {listing.days} days
                </p>
                <p className="card-country">{listing.country}</p>
              </div>
              <div className="p-2">
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => navigate(`/listing/${listing._id}`)}
                >
                  Explore
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default Content;
