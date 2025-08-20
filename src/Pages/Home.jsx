import React, { useRef } from 'react';
import Header from '../components/Header';
import Sliders from '../components/Sliders';
import About from './About';
import Service from './Service';
import Featured from './Featured';
import Footer from './Footer';

const Home = () => {
  return (
    <div>
      <Header />
      <Sliders/>
      <About/>
      <Service/>
      <Featured/>
      <Footer/>
    </div>
  );
};

export default Home;