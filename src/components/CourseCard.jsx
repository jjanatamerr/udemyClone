import React from "react";

export default function CourseCard({ course }) {
  return (
    <div className="course-card">
      <img src={course.image} alt="" className="course-img" />

      <h3>{course.title}</h3>
      <p className="instructor">{course.instructor}</p>
      <p className="rating">⭐ {course.rating}</p>
      <p className="price">E£{course.price}</p>
    </div>
  );
}