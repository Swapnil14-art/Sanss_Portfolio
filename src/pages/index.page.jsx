/* eslint-disable react/jsx-props-no-spreading */
import About from '@src/pages/components/about/Index';
import Clients from '@src/pages/components/clients/Index';
import CustomHead from '@src/components/dom/CustomHead';
import Home from '@src/pages/components/home/Index';
import Projects from '@src/pages/components/projects/Index';
import Quote from '@src/pages/components/quote/Index';
import portfolioConfig from '@src/config/portfolio';

function Page() {
  return (
    <>
      <CustomHead {...portfolioConfig.seo} />
      <Home />
      <About />
      <Clients />
      <Quote />
      <Projects />
    </>
  );
}

export default Page;
