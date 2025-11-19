import React from "react";

import { courses } from "../data";
import CourseCard from "./CourseCard";

export default function CourseList() {
  return (
    <div className="section">
      <h2>Students are viewing</h2>

      <div className="courses-container">
        {courses.map(c => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
}