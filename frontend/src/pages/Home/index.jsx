import React from "react";
import Hero from "../../components/Hero";
import Showcase from "../../components/Showcase";
import WhyUs from "../../components/WhyUs";
import Partners from "../../components/Partners";
import FAQ from "../../components/FAQ";
import Features from "../../components/Features";
import { Helmet } from "react-helmet-async";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>SumTekstil & Safety</title>
        <meta
          name="description"
          content="SumTekstilin ana səhifəsi — məhsullar, blog yazıları və əlaqə məlumatları."
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>
      <Hero />
      <Showcase />
      <WhyUs />
      <Partners />
      <FAQ />
      <Features />
    </>
  );
};

export default Home;
