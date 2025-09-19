import React, { Component } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import OrderStrip from "./OrderStrip";
import MainBanner from "./MainBanner";
import MenuCategories from "./MenuCategories";
import AllCard from "./AllCards";
import Footer from "./Footer";
import "./styles.css";


class App extends Component {
  render() {
    return (
      <div>
       
        <div className="sticky-wrapper">
          <Header />
          <Navbar />
        </div>

      
        <OrderStrip />

        
        <MainBanner/>
        <MenuCategories />
        <AllCard/>
        <Footer />
      </div>
    );
  }
}

export default App;