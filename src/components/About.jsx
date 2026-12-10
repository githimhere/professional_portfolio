import React from 'react';

const About = () => {
  return (
    <>
      <section className="metric-strip" aria-label="Professional highlights">
        <div>
          <strong>11+ yrs</strong>
          <span>marketing automation and delivery</span>
        </div>
        <div>
          <strong>3 channels</strong>
          <span>Email, SMS, and WhatsApp automation</span>
        </div>
        <div>
          <strong>5+ platforms</strong>
          <span>Enterprise platform delivery</span>
        </div>
        <div>
          <strong>2024</strong>
          <span>IDP Employee of the Quarter</span>
        </div>
      </section>

      <section className="section intro-grid" id="story">
        <div>
          <p className="eyebrow">About</p>
          <h2>Marketing automation that feels organized, scalable, and human.</h2>
        </div>
        <p>
          I connect delivery, operations, data, and campaign execution so marketing teams
          can move faster without losing quality, governance, or visibility.{' '}
          <a href="/about/" style={{ color: 'inherit', textDecoration: 'underline' }}>More about Vishal</a>
        </p>
      </section>
    </>
  );
};

export default About;
