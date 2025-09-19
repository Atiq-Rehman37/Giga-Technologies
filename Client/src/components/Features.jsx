import React from "react";
import { FaPhoneAlt, FaChartLine, FaHeadset } from "react-icons/fa";

const Features = () => {
  return (
    <section id="features" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Platform Features</h2>
        <div className="row g-4">
          <div className="col-md-4 text-center">
            <FaPhoneAlt size={40} className="text-primary mb-3" />
            <h5>Smart Voice Calls</h5>
            <p>Handle customer calls automatically with AI.</p>
          </div>
          <div className="col-md-4 text-center">
            <FaChartLine size={40} className="text-primary mb-3" />
            <h5>Analytics</h5>
            <p>Track performance and improve response times.</p>
          </div>
          <div className="col-md-4 text-center">
            <FaHeadset size={40} className="text-primary mb-3" />
            <h5>24/7 Support</h5>
            <p>Never miss a customer query with 24/7 availability.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
