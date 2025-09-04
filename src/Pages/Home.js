import Button, { Button2 } from "../Components/Button";
import "../Styles/Home.css";
import{ BestFeaturesCard ,AchievementCard, CategoryCard, CourseCardNew, TopCourseCard, QuestionsCard} from "../Components/Card";
import { Titles } from "./About";
import b1 from "../Assets/b1.svg";
import b2 from "../Assets/b2.svg";
import b3 from "../Assets/b3.svg";
import b4 from "../Assets/b4.svg";
import b5 from "../Assets/b5.svg";
import b6 from "../Assets/b6.svg";
import freeCourseImg from "../Assets/free-course.png";
import top1 from "../Assets/top1.jpg";
import top2 from "../Assets/top2.jpg";
import top3 from "../Assets/top3.jpg";
import top4 from "../Assets/top4.jpg";
import top5 from "../Assets/top5.jpg";
import top6 from "../Assets/top6.jpg";
import l1 from "../Assets/l1.jpg";
import l2 from "../Assets/l2.jpg";
import videoBg from "../Assets/video.jpg";
import home3 from "../Assets/home3.png";
import cam1 from "../Assets/cam1.png";
import cam2 from "../Assets/cam2.png";  
import cam3 from "../Assets/cam3.png";
import cam4 from "../Assets/cam4.png";
import cam5 from "../Assets/cam5.png";

export default function Home() {
  return (
    <>
    <section className="home_bg2 d-flex align-items-center ">
      <div className="container ">
        <div className="row justify-content-center">
          <div className="col-lg-10 text-center ">
            <h1 className="h1-title ">
              Get smart <u>opportunity for</u> your best future </h1>
            <p className="mb-4">It is a long established fact that reader will be distracted readable content of a page when.</p>

            <div className="d-flex justify-content-center mb-3">
              <div className="search-wrap">
                <input type="text" className="search-input" placeholder="Search Your Course Here"/>
                <button className="btn0 btn1 search-btn">

                  Search<i className="fa-regular fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="pop-topic text-muted "> Popular Topic: 
              <a className="last-line" > Business</a> 
              , <a className="last-line">Data Science</a>
               , <a className="last-line">Digital Program</a> 
               , <a className="last-line">Finance</a>
               </div>
          </div>
        </div>
      </div>
    </section>
    <div className="bg">
    <div className="cards-container ">
                    <div className="row text-left align-items-start g-1">
                        <div className="col-md-4 ">
                            <BestFeaturesCard
                                title2="Quality Education"
                                description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                            />
                        </div>
                        
                        <div className="col-md-4 ">
                            <BestFeaturesCard
                                title2="Experienced Teachers"
                                description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                            />
                        </div>
                        
                        <div className="col-md-4">
                            <BestFeaturesCard
                                title2="Delicious Food"
                                description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                            />
                        </div>
                    </div>
    </div>
    <section className="section-tow">
    <div className="container">
    <div className="titles text-start" >
           <Titles
         subtitle="Start Learning" 
         maintitle="Popular"
         hilighted="Topics To Learn"
         maintitle2=" From Today."
     />
       </div>

       <div className="mt-5">
         <div className="row g-4">
           <div className="col-md-6 col-lg-4">
             <CategoryCard 
               image={b1}
               title="Business"
               coursesCount="1"
             />
           </div>
           <div className="col-md-6 col-lg-4">
             <CategoryCard 
               image={b2}
               title="Data Science"
               coursesCount="1"
             />
           </div>
           <div className="col-md-6 col-lg-4">
             <CategoryCard 
               image={b3}
               title="Digital Program"
               coursesCount="2"
             />
           </div>
           <div className="col-md-6 col-lg-4">
             <CategoryCard 
               image={b4}
               title="Finance"
               coursesCount="2"
             />
           </div>
           <div className="col-md-6 col-lg-4">
             <CategoryCard 
               image={b5}
               title="Modern Physics"
               coursesCount="3"
             />
           </div>
           <div className="col-md-6 col-lg-4">
             <CategoryCard 
               image={b6}
               title="UI/UX Design"
               coursesCount="3"
             />
           </div>
         </div>
       </div>
       </div>
       <section className="hero-section py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="hero-image-container">
                                <img 
                                    src={freeCourseImg} 
                                    alt="Professional woman" 
                                    className="hero-image img-fluid"
                                />
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="hero-content">
                                <h1 className="hero-title mb-4">
                                    Learn New Skills To Go 
                                    <span className="highlight"> Ahead For Your</span> Career.
                                </h1>
                                <p className="hero-text mb-3">
                                Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et simply. From blogs to emails to ad copies, auto-generate catchy, original, and high-converting copies in popular tones languages.From blogs to emails to ad copies, auto-generate catchy, original and high-converting copies.
                                </p>
                                <p className="text2 mb-4">
                                Auto-generate catchy original and high-converting copies in popular tones languages. From blogs to emails to ad copies auto-generate catchy
                                </p>
                                 <Button title="Explore More" className="btn1  w-lg-auto" />
                            </div>
                        </div>
                        
                    </div>
                </div>
            </section>
            <div className="container">
            <div className="titles text-start" >
           <Titles
         subtitle="Popular Courses " 
         maintitle="Choose Our"
         hilighted="Top Courses"
       />
         </div>
         
         <div className="row g-4 mt-4">
           <div className="col-md-6">
             <CourseCardNew 
               image={top1}
               price="265"
               category="Business"
               title="Financial Security Thinking And Principles Theory"
               lessons="6"
               duration="4 hours"
               rating="4.50"
               difficulty="All Levels"
             />
           </div>
           <div className="col-md-6">
             <CourseCardNew 
               image={top2}
               price="250"
               category="Finance"
               title="Professional Ceramic Moulding For Beginners"
               lessons="15"
               duration="4 hours"
               rating="5.00"
               difficulty="All Levels"
             />
           </div>
           <div className="col-md-6">
             <CourseCardNew 
               image={top3}
               price="Free"
               category="UI/UX Design"
               title="Basic Fundamentals Of Interior & Graphics Design"
               lessons="16"
               duration="22 hours 30 minutes"
               rating="5.00"
               difficulty="Intermediate"
             />
           </div>
           <div className="col-md-6">
             <CourseCardNew 
               image={top4}
               price="Free"
               category="Digital Program"
               title="WordPress For Beginners – Master WordPress"
               lessons="15"
               duration="7 hours 30 minutes"
               rating="4.33"
               difficulty="Beginner"
             />
           </div>
           <div className="col-md-6">
             <CourseCardNew 
               image={top5}
               price="300"
               category="Data Science"
               title="The Complete Python Course For Beginner 2023"
               lessons="14"
               duration="18 hours 20 minutes"
               rating="4.00"
               difficulty="Intermediate"
             />
           </div>
           <div className="col-md-6">
             <CourseCardNew 
               image={top6}
               price="Free"
               category="UI/UX Design"
               title="Ultimate Photoshop Training: From Beginner"
               lessons="14"
               duration="13 hours 20 minutes"
               rating="3.33"
               difficulty="All Levels"
             />
           </div>
         </div>
         
         <div className="text-center mt-5 mb-5 d-flex justify-content-center">
           <Button title="View All Course" className="btn1" />
         </div>
         <div className="titles" >
                         <Titles
                            subtitle="Some Fun Fact" 
                            maintitle="Our Great"
                            hilighted="Achievement"
                        />
                    </div>
                    <div className="container py-5">
                        <div className="row">
                            <AchievementCard icon="ti-face-smile" number="854" label="Enrolled Students" />
                            <AchievementCard icon="ti-files" number="521" label="Academic Programs" />
                            <AchievementCard icon="ti-headphone-alt" number="163" label="Winning Award" />
                            <AchievementCard icon="ti-user" number="93" label="Certified Students" />
                        </div>
       </div>
       </div>
    </section>
   
    <section className="video-section">
      <div className="video-background">
        <img 
          src={videoBg} 
          alt="Video Background" 
          className="video-bg img-fluid"
          onError={(e) => {
            console.log('Error loading image:', e.target.src);
            e.target.style.display = 'none';
          }}
          onLoad={() => console.log('Image loaded successfully')}
        />
        <div className="video-overlay">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="video-area">
                  <a href="https://www.youtube.com/watch?v=0KYxN1kJSb0" className="video-button">
                    <i className="fa fa-play"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="py-5 companies-section">
                <div className="container">
                    <div className="companies-title">
                        <h3>Trusted Company Around The World!</h3>
                    </div>
                    <div className="companies-logos">
                        <div className="company-logo" data-index="0">
                            <img src={cam1} alt="Company 1" className="company-image" />
                        </div>
                        <div className="company-logo" data-index="1">
                            <img src={cam2} alt="Company 2" className="company-image" />
                        </div>
                        <div className="company-logo" data-index="2">
                            <img src={cam3} alt="Company 3" className="company-image" />
                        </div>
                        <div className="company-logo" data-index="3">
                            <img src={cam4} alt="Company 4" className="company-image" />
                        </div>
                        <div className="company-logo" data-index="4">
                            <img src={cam5} alt="Company 5" className="company-image" />
                        </div>
                    </div>
                </div>
            </section> 
      <section className="platform-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="content-area">
                <Titles
                  subtitle="Best Online Learning Platform"
                  maintitle="One Platform & Many"
                  hilighted="Courses"
                  maintitle2=" For You"
                />
                <p className="section-description">
                  From blogs to emails to ad copies, auto-generate catchy, original, and high-converting copies in popular tones languages.
                </p>
                <div className="features-list">
                  <div className="feature-item">
                    <i className="ti ti-check text-success"></i>
                    <span>9/10 Average Satisfaction Rate</span>
                  </div>
                  <div className="feature-item">
                    <i className="ti ti-check text-success"></i>
                    <span>96% Completitation Rate</span>
                  </div>
                  <div className="feature-item">
                    <i className="ti ti-check text-success"></i>
                    <span>Friendly Environment & Expert Teacher</span>
                  </div>
                </div>
                <Button2 title="EXPLORE OUR COURSES" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="image-area">
                <img src={home3} alt="Learning Platform" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="top-courses-section ">
        <div className="container">
          <div className="row justify-content-center">
            <div className="titles mb-5">
              <Titles
                subtitle="POPULAR COURSES"
                maintitle="Choose Our"
                hilighted="Top Courses"
              />
            </div>
          </div>

          <div className="row g-4 justify-content-center">
            {topCoursesData.map((course, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <TopCourseCard
                  title={course.title}
                  price={course.price}
                  duration={course.duration}
                  additionalInfo={course.additionalInfo}
                  features={course.features}
                  buttonText={course.buttonText}
                  isPopular={course.isPopular}
                />
              </div>
            ))}
          </div>

          <div className="row justify-content-center mt-5">
            <div className="col-lg-8 text-center">
              <div className="newsletter-section">
                <h3 className="h3-title ">
                  Subscribe to our newsletter, We don't make any spam.
                </h3>
                <p className="newsletter-subtitle">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit sed eiusmod tempor enim minim
                </p>
                <div className="newsletter-form">
                <div className="d-flex justify-content-center mb-3 ">
              <div className="search-wrap">
                <input type="text" className="search-input" placeholder="Search Your Course Here"/>
                <button className="btn0 btn1 search-btn">
                <i className="fa-regular fa-paper-plane"></i>
                </button>
              </div>
            </div>
            </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className="blog-section pb-5">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="titles">
              <Titles
                subtitle="NEWS"
                maintitle="Our Latest"
                hilighted="Blogs"
              />
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <QuestionsCard
                image={blogData[0].image}
                date={blogData[0].date}
                category={blogData[0].category}
                title={blogData[0].title}
                hasImage={blogData[0].hasImage}
              />
            </div>
            <div className="col-lg-4 col-md-6">
              <QuestionsCard
                image={blogData[1].image}
                date={blogData[1].date}
                category={blogData[1].category}
                title={blogData[1].title}
                hasImage={blogData[1].hasImage}
              />
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="row g-4">
                <div className="col-12">
                  <QuestionsCard
                    image={blogData[2].image}
                    date={blogData[2].date}
                    category={blogData[2].category}
                    title={blogData[2].title}
                    hasImage={blogData[2].hasImage}
                  />
                </div>
                <div className="col-12">
                  <QuestionsCard
                    image={blogData[3].image}
                    date={blogData[3].date}
                    category={blogData[3].category}
                    title={blogData[3].title}
                    hasImage={blogData[3].hasImage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    

  </>);
}
const commonFeatures = [
  { icon: "ti ti-calendar", text: "Learn at your own pace" },
  { icon: "ti ti-file", text: "Learn at your own pace" },
  { icon: "ti-light-bulb", text: "Learn at your own pace" },
  { icon: "ti ti-star", text: "Learn at your own pace" },
  { icon: "ti ti-image", text: "Learn at your own pace" },
  { icon: "ti ti-flag", text: "Learn at your own pace" }
];

const topCoursesData = [
  {
    title: "Free",
    price: "0",
    duration: "Month",
    additionalInfo: "Upgrade as you need",
    features: commonFeatures,
    buttonText: "Start Now",
    isPopular: true
  },
  {
    title: "Saver plan",
    price: "29",
    duration: "Month",
    additionalInfo: "$348 Per Year",
    features: commonFeatures,
    buttonText: "Start Now",
    isPopular: true
  },
  {
    title: "Unlimited plan",
    price: "49",
    duration: "Month",
    additionalInfo: "$588 Per Year",
    features: commonFeatures,
    buttonText: "Start Now",
    isPopular: true
  }
];
const blogData = [
  {
    image: l1,
    date: "Jun 01, 2024",
    category: "Technology",
    title: "Professional Mobile Painting and Sculpting",
    hasImage: true
  },
  {
    image: l2,
    date: "May 29, 2024",
    category: "Programming",
    title: "Professional Ceramic Moulding for Beginner",
    hasImage: true
  },
  {
    image: null,
    date: "Jun 01, 2024",
    category: "Technology",
    title: "Professional Mobile Painting and Sculpting",
    hasImage: false
  },
  {
    image: null,
    date: "May 29, 2024",
    category: "Programming",
    title: "Professional Ceramic Moulding for Beginner",
    hasImage: false
  }
];