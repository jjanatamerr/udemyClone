import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import CourseList from "./components/CourseList";
import Trusted from "./components/Trusted";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <CourseList />
      <Trusted />
    </>
  );
}

export default App;