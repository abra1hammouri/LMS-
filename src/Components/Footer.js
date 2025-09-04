import "../Styles/Footer.css";
import logo3 from "../Assets/logo3.png";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="footer-brand">
                                <div className="brand-logo">
                                    <img src={logo3} alt="Edusion Logo" className="logo-img" />
                                </div>
                                <p className="brand-description">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                                    Fusce vitae risus nec dui venenatis dignissim.
                                </p>
                                <div className="social-section ">
                                 <div className="social-icons">
                                 <p className="social-title">CONNECT WITH:</p>
                                            <i className="ti-instagram"></i>
                                            <i className="ti-facebook"></i>
                                            <i className="ti-youtube"></i>
                                           <i className="ti-pinterest"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="footer-section">
                                <h4 className="footer-heading">Courses</h4>
                                <ul className="footer-links">
                                    <li>Creative Writing</li>
                                    <li>Digital Marketing</li>
                                    <li>SEO Business</li>
                                    <li>Social Marketing</li>
                                    <li>Graphic Design</li>
                                    <li>Website Development</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="footer-section">
                                <h4 className="footer-heading">Company</h4>
                                <ul className="footer-links">
                                    <li>About Us</li>
                                    <li>Knowledge Base</li>
                                    <li>Affiliate Program</li>
                                    <li>Community</li>
                                    <li>Market API</li>
                                    <li>Support Team</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-4">
                            <div className="footer-section">
                                <h4 className="footer-heading">Contact Info</h4>
                                <div className="contact-item">
                                    <i className="ti ti-mobile contact-icon"></i>
                                    <div className="contact-text">
                                        <span className="contact-label">Phone Number</span>
                                        <span className="contact-value">+88 457 845 695</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <i className="ti ti-email contact-icon"></i>
                                    <div className="contact-text">
                                        <span className="contact-label">Email Address</span>
                                        <span className="contact-value">example#yourmail.com</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <i className="ti ti-map contact-icon"></i>
                                    <div className="contact-text">
                                        <span className="contact-label">Location</span>
                                        <span className="contact-value">California, USA</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                <div className="footer-bottom">
                    <div className="row ">
                        <div className="col-md-6">
                            <p className="copyright">
                                © 2025 Edusion. All Rights Reserved
                            </p>
                        </div>
                        <div className="col-md-6">
                            <div className="legal-links">
                                <a href="#">Terms & Conditions</a>
                                <a href="#">Special</a>
                                <a href="#">Privacy Policy</a>
                            </div>
                        </div>
                    </div>
                </div></div>
                
            </div>
        </footer>
    );
}
