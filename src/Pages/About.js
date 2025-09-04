import HeadSection from "../Components/HeadSection";
import { useState } from "react";
import{ BestFeaturesCard ,FeatureCard,AchievementCard,InstructorCard,QuestionsCard} from "../Components/Card";
import "../Styles/About.css";
import Button from "../Components/Button";
import freeCourseImg from "../Assets/free-course.png";
import "../Styles/button.css"
import faqImg from "../Assets/faq.png";
import teamImage2 from '../Assets/team2.jpg';
import teamImage1 from '../Assets/team1.jpg';
import teamImage3 from '../Assets/team3.jpg';
import teamImage4 from '../Assets/team4.jpg';
import cam1 from '../Assets/cam1.png';
import cam2 from '../Assets/cam2.png';
import cam3 from '../Assets/cam3.png';
import cam4 from '../Assets/cam4.png';
import cam5 from '../Assets/cam5.png';


export default function About(){
    return(
        <div id="about">
            <HeadSection title="About Us" textmuted="Contact" textsuccess="About Us"/>
            <div className="bg">
            <section className="card-section">
                <div className="cards-container ">
                    <div className="row text-left align-items-start g-1">
                        <div className="col-md-4 ">
                            <BestFeaturesCard
                                title2="Quality Education"
                                description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                            />
                        </div>    <div className="col-md-4 ">
                            <BestFeaturesCard
                                title2="Experienced Teachers"
                                description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                            />
                        </div>    <div className="col-md-4">
                            <BestFeaturesCard
                                title2="Delicious Food"
                                description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                            />
                        </div></div>
                </div>
            </section>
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
                            </div></div>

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
                                 <Button title="Explore More" className="btn1" />
                            </div></div>
                        <Titles
                            subtitle="Why Choose Edusion" 
                            maintitle="Find the"
                            hilighted="Best Features"
                             maintitle2=" Of Edusion"
                        />
                    </div></div>
            </section>
            <section className="py-5">
                <div className="container">
                    <div className="row">
                        <FeatureCard 
                            icon="ti-book"
                            title="Learn More Anywhere"
                            text="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                        />
                        <FeatureCard 
                            icon="ti-heart"
                            title="Expert Instructor"
                            text="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                        />
                        <FeatureCard 
                            icon="ti-user"
                            title="Team Management"
                            text="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                        />
                        <FeatureCard 
                            icon="ti-eye"
                            title="Course Planning"
                            text="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                        />
                        <FeatureCard 
                          icon="ti-light-bulb light"
                            title="Teacher Monitoring"
                            text="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                        />
                        <FeatureCard 
                            icon="ti-email"
                            title="24/7 Strong Support"
                            text="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                        />
                    </div><div className="titles" >
                         <Titles
                            subtitle="Some Fun Fact" 
                            maintitle="Our Great"
                            hilighted="Achievement"
                        />
                    </div><div className="container py-5">
                        <div className="row">
                            <AchievementCard icon="ti-face-smile" number="854" label="Enrolled Students" />
                            <AchievementCard icon="ti-files" number="521" label="Academic Programs" />
                            <AchievementCard icon="ti-headphone-alt" number="163" label="Winning Award" />
                            <AchievementCard icon="ti-user" number="93" label="Certified Students" />
                        </div>
    </div>

                </div>
            </section>
            <section className="py-5 bg2">
                <div className="container">
                    <div className="titles" >
                        <Titles
                            subtitle="Team Member"
                            maintitle="Our Expert"
                            hilighted=" Instructors"
                        />
                    </div><div className="row">
                        <InstructorCard
                            name="Daniel Miller"
                            role="Logo Expert"
                            image={teamImage2}
                            students={3}
                            socials={{ facebook: "#", twitter: "#", linkedin: "#" }}
                        />
                        <InstructorCard
                            name="Masum Billah"
                            role="Developer"
                            image={teamImage1}
                            courses={6}
                            students={5}
                            socials={{ facebook: "#", twitter: "#", linkedin: "#" }}
                        />
                        <InstructorCard
                            name="Kenneth Renteria"
                            role="Marketer"
                            image={teamImage3}
                            courses={0}
                            students={0}
                            socials={{ facebook: "#", twitter: "#", linkedin: "#" }}
                        />
                        <InstructorCard
                            name="Richard Hood"
                            role="UI UX Designer"
                            image={teamImage4}
                            courses={2}
                            students={0}
                            socials={{ facebook: "#", twitter: "#", linkedin: "#" }}
                        />
                    </div></div>
            </section>
            <section className="py-5 faq-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="titles mb-5">
                                <Titles
                                    subtitle="Frequently Asked Question"
                                    maintitle="General"
                                    hilighted=" Questions"
                                />
                            </div>    <FAQAccordion/>
                        </div><div className="col-lg-5">
                            <div className="faq-image-wrap">
                                <img src={faqImg} alt="FAQ" className="img-fluid"/>
                            </div></div>
                    </div></div>
           
            <section className="py-5 companies-section">
                <div className="container">
                    <div className="companies-title">
                        <h3>Trusted Company Around The World!</h3>
                    </div><div className="companies-logos">
                        <div className="company-logo" data-index="0">
                            <img src={cam1} alt="Company 1" className="company-image" />
                        </div><div className="company-logo" data-index="1">
                            <img src={cam2} alt="Company 2" className="company-image" />
                        </div><div className="company-logo" data-index="2">
                            <img src={cam3} alt="Company 3" className="company-image" />
                        </div><div className="company-logo" data-index="3">
                            <img src={cam4} alt="Company 4" className="company-image" />
                        </div><div className="company-logo" data-index="4">
                            <img src={cam5} alt="Company 5" className="company-image" />
                        </div></div>
                </div>
            </section>
            </section>
           </div> 
        </div>
    );
}
export function Titles({subtitle,maintitle,hilighted,maintitle2}){
    return(
        <div className="titles text-start">
                        <h2 className="features-subtitle">{subtitle}</h2>
                        <p className="features-title">{maintitle} <span className="highlight">{hilighted}</span>{maintitle2}</p>
                </div>
    );
}
function FAQAccordion(){
    const items = [
        {
            q: "What does it take excellent author?",
            a: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use. Simple & easy gotta love that. Great value and so easy to use."
        },
        {
            q: "Who will view my content?",
            a: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
        },
        {
            q: "What does it take become an author?",
            a: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
        },
        {
            q: "How to Change my Password easily?",
            a: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
        },
        {
            q: "How does it create content?",
            a: "Great value and so easy to use and saves me so much time! I was shocked by how much time and brain energy it saved me. Simple & easy gotta love that. Great value and so easy to use."
        }
    ];

    const [openIndex, setOpenIndex] = useState(0);

    return (
        <div className="faq-accordion">
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                    <div className={`acc-item ${isOpen ? "open" : ""}`} key={index}>
                        <button className="acc-header" onClick={()=> setOpenIndex(isOpen ? -1 : index)}>
                            <span className="acc-title">{item.q}</span>
                            <i className={`ti ti-angle-down acc-icon ${isOpen ? "rot" : ""}`}></i>
                        </button>
                        {isOpen && (
                            <div className="acc-content">
                                <p className="mb-0">{item.a}</p>
                            </div>)}
                    </div>);
            })}
        </div>
    );
}


