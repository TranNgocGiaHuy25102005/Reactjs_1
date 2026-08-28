import React from 'react';

const Card = ({ icon, title, description }) => {
  return (
    <div className="col-lg-4 mb-5">
      <div className="card bg-light border-0 h-100">
        <div className="card-body text-center p-4 p-lg-5 pt-0 pt-lg-0">
          <div 
            className="bg-primary text-white rounded-3 mb-4 mt-n4 d-inline-flex align-items-center justify-content-center" 
            style={{ width: '4rem', height: '4rem', fontSize: '2rem' }}
          >
            <i className={icon}></i>
          </div>
          <h2 className="fs-4 fw-bold">{title}</h2>
          <p className="mb-0">{description}</p>
        </div>
      </div>
    </div>
  );
};

const Item = () => {
  return (
    <section className="pt-5">
      <div className="container px-lg-5">
        <div className="row gx-lg-5">
          <Card 
            icon="bi bi-collection" 
            title="Fresh new layout" 
            description="With Bootstrap 5, we've created a fresh new layout for this template!" 
          />
          <Card 
            icon="bi bi-cloud-download" 
            title="Free to download" 
            description="As always, Start Bootstrap has a powerful collection of free templates." 
          />
          <Card 
            icon="bi bi-card-heading" 
            title="Jumbotron hero header" 
            description="The heroic part of this template is the jumbotron hero header!" 
          />
          <Card 
            icon="bi bi-bootstrap" 
            title="Feature boxes" 
            description="We've created some custom feature boxes using Bootstrap icons!" 
          />
          <Card 
            icon="bi bi-code" 
            title="Simple clean code" 
            description="We keep our dependencies up to date and squash bugs as they come!" 
          />
          <Card 
            icon="bi bi-patch-check" 
            title="A name you trust" 
            description="Start Bootstrap has been the leader in free Bootstrap templates since 2013!" 
          />
        </div>
      </div>
    </section>
  );
};

export default Item;