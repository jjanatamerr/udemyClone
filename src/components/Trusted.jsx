import React from "react";

import { companies } from "../data";

export default function Trusted() {
  return (
    <div className="trusted-section">
      <h2>Trusted by companies of all sizes</h2>

      <div className="company-logos">
        {companies.map(c => (
          <img key={c.id} src={c.logo} alt="company logo" />
        ))}
      </div>
    </div>
  );
}