import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const features = [
    {
      title: 'Easy Property Search',
      description: 'Find homes by location, property type, price, bedrooms, and availability.',
    },
    {
      title: 'Saved Homes',
      description: 'Keep your favorite homes close so you can compare and return anytime.',
    },
    {
      title: 'Direct Owner Contact',
      description: 'Send inquiries from the details page and connect with property owners directly.',
    },
    {
      title: 'Personal Dashboard',
      description: 'Manage your listings, inquiries, saved homes, and profile in one place.',
    },
  ];

  return (
    <section className="page home-page">
      <div className="hero">
        <div className="hero-content">
          <p className="eyebrow">Modern housing marketplace</p>
          <h1>Discover Comfortable Homes Around You</h1>
          <p>
            Search properties, save favorites, contact owners, and manage your listings from a
            simple housing platform made for everyday renters, buyers, owners, and admins.
          </p>
          <div className="actions">
            <Link to="/properties" className="button primary">
              Explore Listings
            </Link>
            <Link to="/properties/create" className="button secondary">
              List a Property
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-house-card">
            <div className="hero-roof" />
            <div className="hero-house">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="hero-mini-card">
            <strong>Fresh listings</strong>
            <span>Homes, apartments, land</span>
          </div>
        </div>
      </div>

      <div className="home-highlight-row">
        <div>
          <strong>Search</strong>
          <span>Filter by location, price, type, bedrooms, and status.</span>
        </div>
        <div>
          <strong>Save</strong>
          <span>Keep favorite homes ready for later comparison.</span>
        </div>
        <div>
          <strong>Manage</strong>
          <span>Owners and admins keep listings and inquiries organized.</span>
        </div>
      </div>

      <div className="section-heading">
        <p className="eyebrow">Built for everyday housing needs</p>
        <h2>Find, save, contact, and manage homes with less stress.</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Home;
