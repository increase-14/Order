import React from "react";
import Nav from "./components/Nav";
import Senses from "./components/Senses";
import Deals from "./components/Deals";
import Map from "./components/Map";
import Restaurants from "./components/Restaurants";
import More from "./components/More";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Nav />
      <Senses/>
      <Deals/>
      <Map/>
      <Restaurants/>
      <More/>
      <Footer/>
    </div>
  );
};

export default App;
