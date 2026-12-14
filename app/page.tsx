import Technologies from "@/app/Components/Technologies";
import Project from "@/app/Components/Project";
import Home from "@/app/Components/Home"
import LetConnect from "@/app/Components/LetConnect";
import Contact from "@/app/Components/Contact";

const page = () => {
  return (
    <>
      <Home />
      
      <Project/>
      <Technologies />

      <Contact />
      
      <LetConnect />
    </>
  );
};

export default page;
