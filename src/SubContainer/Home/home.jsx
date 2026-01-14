import React from "react";
import HeroSubComp from "../../subComponent/heroSub/hero";
import Section from "../../subComponent/componetsSection/section"

const Home = () => {
  return (
    <>
      <div className="">
        <HeroSubComp />
        <Section />
      </div>
    </>
  );
};

export default Home;
