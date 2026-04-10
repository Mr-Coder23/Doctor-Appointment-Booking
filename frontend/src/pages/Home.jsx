import React from 'react';
import Header from '../Components/Header';
import SpecialityMenu from '../Components/SpecialityMenu';
import TopDoctors from '../Components/TopDoctor';
import Banner from '../Components/Banner';

const Home = () => {
  return (
    <main className="bg-white">
      <Header />
      <SpecialityMenu />
      <TopDoctors />
      <Banner />
    </main>
  );
};

export default Home;
