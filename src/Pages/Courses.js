import React, { useState } from 'react';
import Button from "../Components/Button";
import HeadSection from "../Components/HeadSection";
import "../Styles/Home.css";
import { CourseCardCourses, CategoryCard } from "../Components/Card";
import { Titles } from "./About";
import "../Styles/Courses.css";
import b1 from "../Assets/b1.svg";
import b2 from "../Assets/b2.svg";
import b3 from "../Assets/b3.svg";
import b4 from "../Assets/b4.svg";
import b5 from "../Assets/b5.svg";
import b6 from "../Assets/b6.svg";
import top1 from "../Assets/top1.jpg";
import top2 from "../Assets/top2.jpg";
import top3 from "../Assets/top3.jpg";
import top4 from "../Assets/top4.jpg";
import top5 from "../Assets/top5.jpg";
import top6 from "../Assets/top6.jpg";
import top7 from "../Assets/top7.jpg";
import top8 from "../Assets/top8.jpg";
import top9 from "../Assets/top9.jpg";
import top10 from "../Assets/top10.jpg";
import top11 from "../Assets/top11.jpg";

export default function Courses() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 2;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };


  const page1Courses = [
    {
      image: top1,
      price: "265",
      category: "Business",
      title: "Financial Security Thinking And Principles Theory",
      lessons: "6",
      duration: "4 hours",
      rating: "4.50",
      difficulty: "All Levels"
    },
    {
      image: top2,
      price: "250",
      category: "Finance",
      title: "Professional Ceramic Moulding For Beginners",
      lessons: "15",
      duration: "4 hours",
      rating: "5.00",
      difficulty: "All Levels"
    },
    {
      image: top3,
      price: "Free",
      category: "UI/UX Design",
      title: "Basic Fundamentals Of Interior & Graphics Design",
      lessons: "16",
      duration: "22 hours 30 minutes",
      rating: "5.00",
      difficulty: "Intermediate"
    },
    {
      image: top4,
      price: "Free",
      category: "Digital Program",
      title: "WordPress For Beginners – Master WordPress",
      lessons: "15",
      duration: "7 hours 30 minutes",
      rating: "4.33",
      difficulty: "Beginner"
    },
    {
      image: top5,
      price: "300",
      category: "Data Science",
      title: "The Complete Python Course For Beginner 2023",
      lessons: "14",
      duration: "18 hours 20 minutes",
      rating: "4.00",
      difficulty: "Intermediate"
    },
    {
      image: top6,
      price: "Free",
      category: "UI/UX Design",
      title: "Ultimate Photoshop Training: From Beginner",
      lessons: "14",
      duration: "13 hours 20 minutes",
      rating: "3.33",
      difficulty: "All Levels"
    },
    {
      image: top7,
      price: "180",
      category: "Business",
      title: "Advanced Business Strategy and Management",
      lessons: "12",
      duration: "8 hours 45 minutes",
      rating: "4.75",
      difficulty: "Advanced"
    },
    {
      image: top8,
      price: "220",
      category: "Data Science",
      title: "Machine Learning Fundamentals with Python",
      lessons: "18",
      duration: "15 hours 30 minutes",
      rating: "4.80",
      difficulty: "Intermediate"
    },
    {
      image: top9,
      price: "Free",
      category: "Digital Program",
      title: "Complete Web Development Bootcamp 2024",
      lessons: "25",
      duration: "35 hours 15 minutes",
      rating: "4.90",
      difficulty: "Beginner"
    }
    ];

  const page2Courses = [
    {
      image: top10,
      price: "150",
      category: "Digital Program",
      title: "Increasing Engagement With Instagram & Facebook",
      lessons: "14",
      duration: "3 hours 20 minutes",
      rating: "4.50",
      difficulty: "Intermediate"
    },
    {
      image: top11,
      price: "200",
      category: "UI/UX Design",
      title: "Introduction To Color Theory & Basic UI/UX",
      lessons: "15",
      duration: "17 hours 20 minutes",
      rating: "4.33",
      difficulty: "All Levels"
    }
    ];
  const currentCourses = currentPage === 1 ? page1Courses : page2Courses;

  return (
    <>
      <HeadSection 
        title="Courses"
        textsuccess="Home"
        textmuted="Courses"
      />

      <div className="bg">

        <div className="container py-5">
                                <div className="row g-4 pt-5">
            {currentCourses.map((course, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <CourseCardCourses 
                  image={course.image}
                  price={course.price}
                  category={course.category}
                  title={course.title}
                  lessons={course.lessons}
                  duration={course.duration}
                  rating={course.rating}
                  difficulty={course.difficulty}
                />
              </div>  ))}
                  </div>
          <div className="pagination-bar">
            <div className="pagination-info">
              <span className="page-text">Page {currentPage} of {totalPages}</span>
            </div>  <div className="pagination-controls">
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <span 
                    key={page}
                    className={`page-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </span>
                ))}
              </div>    <button 
                className="pagination-button"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                <i className="fa fa-chevron-right"></i>
              </button>
            </div>        </div>                </div>              </div>    </>
  );
}
