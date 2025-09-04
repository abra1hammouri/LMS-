import "../Styles/Contact.css";

import HeadSection from "../Components/HeadSection";
import Card from "../Components/Card";
import MyForm from "../Components/Form";

export default function Contact(){
    return(
        <div id="contact">
            <HeadSection title="Contact" textmuted="Contact" textsuccess="Home"/>
            <section className="contact-section">
                <div className="container my-5 mt">
                  <div className="row text-center align-items-start">
                    <div className="col-md-4 border-end">
                      <Card
                        iconClass="fa-regular fa-map"
                        title="Our Location"
                        line1="3481 Melrose Place, Beverly Hills"
                        line2="CA 90210"
                      />
                    </div>

                    <div className="col-md-4 border-end">
                      <Card
                        iconClass="bi-phone"
                        title="Telephone"
                        line1="(+1) 517 397 7100"
                        line2="(+1) 411 315 8138"
                      />
                    </div>

                    <div className="col-md-4">
                      <Card
                        iconClass="bi-envelope"
                        title="Send Email"
                        line1="info@example.com"
                        line2="admin@example.com"
                      />
                    </div>
                  </div>
                </div>
                <div className="container py-5">
                  <MyForm />
                </div>
            </section>
        </div>
    );
}
