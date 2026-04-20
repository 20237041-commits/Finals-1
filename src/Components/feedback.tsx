import React, { useState } from "react";
import "./Feedback.css";   // ← import the CSS

const Feedback: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: "", course: "", rating: "", comments: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.course || !formData.rating || !formData.comments) {
      alert("All fields are required!"); return;
    }
    const ratingNum = Number(formData.rating);
    try {
      const res = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, rating: ratingNum }),
      });
      const data = await res.json();
      alert(data.message);
      setFormData({ studentName: "", course: "", rating: "", comments: "" });
    } catch (error) {
      console.error(error);
      alert("Error submitting feedback.");
    }
  };

  return (
    <div className="feedback-wrapper">
      <div className="feedback-header">
        <span className="label">University Feedback Portal</span>
        <h1>Course Feedback</h1>
        <p>Your feedback helps improve the quality of our courses.</p>
      </div>

      <form className="feedback-form" onSubmit={handleSubmit}>

        <div className="field-group">
          <label>Student Name</label>
          <input type="text" name="studentName" placeholder="Enter your full name"
            value={formData.studentName} onChange={handleChange} />
        </div>

        <div className="field-group">
          <label>Course</label>
          <select name="course" value={formData.course} onChange={handleChange}>
            <option value="">-- Select Course --</option>
            <option value="APTECH1">APTECH1</option>
            <option value="WEBDEV">WEBDEV</option>
            <option value="DBMS">DBMS</option>
          </select>
        </div>

        <div className="rating-group">
          <label>Rating</label>
          <div className="rating-options">
            {[1, 2, 3, 4, 5].map((num) => (
              <label key={num}>
                <input type="radio" name="rating" value={String(num)}
                  checked={formData.rating === String(num)} onChange={handleChange} />
                {num}
              </label>
            ))}
          </div>
        </div>

        <div className="field-group">
          <label>Comments</label>
          <textarea name="comments" placeholder="Share your thoughts about the course..."
            value={formData.comments} onChange={handleChange} />
        </div>

        <div className="form-divider" />

        <button type="submit" className="submit-btn">Submit Feedback</button>

        <p className="form-note">All responses are recorded and reviewed by the Academic Affairs Office.</p>

      </form>
    </div>
  );
};

export default Feedback;