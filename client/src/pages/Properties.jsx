import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api.js';
import { useAuth } from '../context/useAuth.js';
import { getImageUrl } from '../utils/imageUrl.js';

const initialFilters = {
  search: '',
  location: '',
  propertyType: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  status: '',
};

const sampleListings = [
  {
    _id: 'sample-bonapriso-villa',
    title: 'Modern Family Villa in Bonapriso',
    description:
      'A bright family villa with secure parking, fitted kitchen, private terrace, and quick access to schools and restaurants.',
    price: 185000000,
    location: 'Bonapriso, Douala',
    propertyType: 'house',
    bedrooms: 5,
    bathrooms: 4,
    status: 'available',
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'],
    isSample: true,
  },
  {
    _id: 'sample-bastos-apartment',
    title: 'Executive Apartment Near Bastos',
    description:
      'A polished city apartment with ensuite bedrooms, open living space, backup power, and controlled access.',
    price: 95000000,
    location: 'Bastos, Yaounde',
    propertyType: 'apartment',
    bedrooms: 3,
    bathrooms: 3,
    status: 'available',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'],
    isSample: true,
  },
  {
    _id: 'sample-akwa-commercial',
    title: 'Prime Commercial Space in Akwa',
    description:
      'A visible commercial unit with flexible floor space, frontage for signage, reliable utilities, and easy access.',
    price: 125000000,
    location: 'Akwa, Douala',
    propertyType: 'commercial',
    bedrooms: 0,
    bathrooms: 2,
    status: 'available',
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'],
    isSample: true,
  },
  {
    _id: 'sample-kribi-land',
    title: 'Residential Land in Kribi',
    description:
      'A titled residential plot in a growing area with road access and nearby utilities for a private home or rental project.',
    price: 42000000,
    location: 'Kribi',
    propertyType: 'land',
    bedrooms: 0,
    bathrooms: 0,
    status: 'available',
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'],
    isSample: true,
  },
];

const listingMatchesFilters = (listing, activeFilters) => {
  const searchText = `${listing.title} ${listing.description} ${listing.location}`.toLowerCase();
  const search = activeFilters.search.toLowerCase();
  const location = activeFilters.location.toLowerCase();

  return (
    (!search || searchText.includes(search)) &&
    (!location || listing.location.toLowerCase().includes(location)) &&
    (!activeFilters.propertyType || listing.propertyType === activeFilters.propertyType) &&
    (!activeFilters.minPrice || listing.price >= Number(activeFilters.minPrice)) &&
    (!activeFilters.maxPrice || listing.price <= Number(activeFilters.maxPrice)) &&
    (!activeFilters.bedrooms || listing.bedrooms >= Number(activeFilters.bedrooms)) &&
    (!activeFilters.status || listing.status === activeFilters.status)
  );
};

const getSampleListings = (activeFilters) =>
  sampleListings.filter((listing) => listingMatchesFilters(listing, activeFilters));

function Properties() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const fetchProperties = async (pageNumber = 1, activeFilters = filters) => {
    setLoading(true);
    setError('');
    setMessage('');
    setNotice('');

    try {
      const params = {
        page: pageNumber,
        limit: 6,
      };

      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value) {
          params[key] = value;
        }
      });

      const response = await api.get('/properties', { params });
      const liveProperties = response.data.properties || [];

      if (liveProperties.length === 0) {
        const demoListings = getSampleListings(activeFilters);
        setProperties(demoListings);
        setPage(1);
        setPages(1);
        setTotal(demoListings.length);
        setCount(demoListings.length);
        setNotice('Showing sample listings. Add real properties from the List a Property page.');
        return;
      }

      setProperties(liveProperties);
      setPage(response.data.page || 1);
      setPages(response.data.pages || 1);
      setTotal(response.data.total || 0);
      setCount(response.data.count || 0);
    } catch (err) {
      const demoListings = getSampleListings(activeFilters);
      setProperties(demoListings);
      setPage(1);
      setPages(1);
      setTotal(demoListings.length);
      setCount(demoListings.length);
      setNotice('Showing sample listings because live properties could not be loaded.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(1, initialFilters);
  }, []);

  const handleChange = (event) => {
    setFilters({
      ...filters,
      [event.target.name]: event.target.value,
    });
  };

  const handleSearch = (event) => {
    event.preventDefault();
    fetchProperties(1, filters);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    fetchProperties(1, initialFilters);
  };

  const goToPreviousPage = () => {
    if (page > 1) {
      fetchProperties(page - 1, filters);
    }
  };

  const goToNextPage = () => {
    if (page < pages) {
      fetchProperties(page + 1, filters);
    }
  };

  const handleSaveProperty = async (propertyId) => {
    setMessage('');
    setError('');

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await api.post(`/favorites/${propertyId}`);
      setMessage(response.data.message || 'Property saved successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save property');
    }
  };

  return (
    <section className="page properties-page">
      <div className="page-intro">
        <p className="eyebrow">Explore homes</p>
        <h1>Properties</h1>
        <p>Browse available listings and filter by location, type, price, bedrooms, and status.</p>
      </div>

      <form className="filter-form" onSubmit={handleSearch}>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search title, description, or location"
        />
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={handleChange}
          placeholder="Location"
        />
        <select name="propertyType" value={filters.propertyType} onChange={handleChange}>
          <option value="">Property Type</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="land">Land</option>
          <option value="commercial">Commercial</option>
        </select>
        <input
          type="number"
          name="minPrice"
          value={filters.minPrice}
          onChange={handleChange}
          placeholder="Min price"
        />
        <input
          type="number"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleChange}
          placeholder="Max price"
        />
        <input
          type="number"
          name="bedrooms"
          value={filters.bedrooms}
          onChange={handleChange}
          placeholder="Bedrooms"
        />
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="">Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="rented">Rented</option>
        </select>
        <div className="filter-actions">
          <button type="submit" className="button primary">
            Search
          </button>
          <button type="button" className="button secondary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      </form>

      {loading && <p className="loading-text">Loading properties...</p>}
      {message && <p className="success-message">{message}</p>}
      {notice && <p className="notice-message">{notice}</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && properties.length === 0 && (
        <div className="empty-state">
          <h2>No properties found</h2>
          <p>Try adjusting your search or clearing the filters.</p>
        </div>
      )}

      {!loading && !error && properties.length > 0 && (
        <>
          <div className="results-summary">
            Showing {count} of {total} properties
          </div>
          <div className="property-grid">
            {properties.map((property) => (
              <article className="property-card" key={property._id}>
                {property.images?.length > 0 ? (
                  <img
                    className="property-card-image"
                    src={getImageUrl(property.images[0])}
                    alt={property.title}
                  />
                ) : (
                  <div className="image-placeholder">No Image Available</div>
                )}
                <div className="property-card-body">
                  <div className="property-card-top">
                    <h2>{property.title}</h2>
                    <span className={`status-pill ${property.status}`}>{property.status}</span>
                  </div>
                  <p>{property.location}</p>
                  <p className="price">FCFA {Number(property.price).toLocaleString()}</p>
                  <div className="property-meta">
                    <span>{property.propertyType}</span>
                    <span>{property.bedrooms || 0} beds</span>
                    <span>{property.bathrooms || 0} baths</span>
                  </div>
                  <div className="property-actions">
                    {property.isSample ? (
                      <button type="button" className="button primary" disabled>
                        Sample Listing
                      </button>
                    ) : (
                      <>
                        <Link to={`/properties/${property._id}`} className="button primary">
                          View Details
                        </Link>
                        <button
                          type="button"
                          className="button save-button"
                          onClick={() => handleSaveProperty(property._id)}
                        >
                          Save
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="pagination">
            <button
              type="button"
              className="button secondary"
              onClick={goToPreviousPage}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span>
              Page {page} of {pages}
            </span>
            <button
              type="button"
              className="button secondary"
              onClick={goToNextPage}
              disabled={page >= pages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Properties;
