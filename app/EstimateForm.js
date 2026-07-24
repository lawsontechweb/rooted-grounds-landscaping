"use client";

import { useState } from "react";

export default function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="fname">First name</label>
          <input id="fname" type="text" required />
        </div>
        <div className="form-row">
          <label htmlFor="lname">Last name</label>
          <input id="lname" type="text" required />
        </div>
      </div>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" required />
        </div>
        <div className="form-row">
          <label htmlFor="service">Service needed</label>
          <select id="service">
            <option>Weekly lawn care</option>
            <option>Seasonal cleanup</option>
            <option>Landscape redesign</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <label htmlFor="details">Tell us about your yard</label>
        <textarea
          id="details"
          rows="3"
          placeholder="Size of yard, current issues, timeline..."
        />
      </div>
      <button type="submit" className="submit-btn">
        Request Free Estimate
      </button>
      {submitted && (
        <p className="form-note">
          Thanks — this is a demo form. On the live site, this connects to
          email/CRM automatically.
        </p>
      )}
    </form>
  );
}
