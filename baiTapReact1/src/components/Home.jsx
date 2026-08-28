import React from 'react';
import Header from './Header';
import Banner from './Banner';
import Item from './Item';
import Footer from './Footer';

const Home = () => {
  return (
    <div>
      <Header />
      <Banner />
      <section className="pt-4">
        <div className="container px-lg-5">
          <div className="row gx-lg-5">
            <Item />
 
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;