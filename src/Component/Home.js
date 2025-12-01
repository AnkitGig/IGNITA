import React, { lazy, Suspense, useEffect } from "react";
import Navbar from "./Navbar";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { Helmet } from "react-helmet";
import { Icon } from "@iconify/react";
import brochure from "../asset/Taksheela Brochure.pdf";

// Lazy load the components
const StartJourney = lazy(() =>
  import(/* webpackPrefetch: true */ "./StartJourney")
);
const ReadMoreAboutUs = lazy(() =>
  import(/* webpackPrefetch: true */ "./ReadMoreAboutUs")
);
const Testimonial = lazy(() =>
  import(/* webpackPrefetch: true */ "./Testimonial")
);
const Footer = lazy(() => import("./Footer"));
const NewsComponent = lazy(() =>
  import(/* webpackPrefetch: true */ "src/mbbs/News")
);
const WebinarEvent = lazy(() =>
  import(/* webpackPrefetch: true */ "src/Home/WebinarEvent")
);
const OurServices = lazy(() =>
  import(/* webpackPrefetch: true */ "src/Home/OurServices")
);
const BrochureVideo = lazy(() =>
  import(/* webpackPrefetch: true */ "src/Home/BrochureVideo")
);

const imageBaseUrl = process.env.REACT_APP_IMAGE_URL
const icon2 = imageBaseUrl + "p2.png";
const icon4 = imageBaseUrl + "p4.png";
const icon5 = imageBaseUrl + "p1.png";
const icon7 = imageBaseUrl + "p3.png";
const icon8 = imageBaseUrl + "p8.png";
const icon9 = imageBaseUrl + "p9.png";


const Home = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = brochure;
    link.setAttribute("download", "Taksheela Brochure.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
        Best Study Abroad & Test Prep Experts | Taksheela Institute
        </title>
        <meta
          name="description"
          content="Explore Taksheela Institute for expert study abroad, MBBS, immigration, and test prep services. Serving Delhi, Kolkata, Jaipur—your gateway to global education!"
        />
        <meta
          name="keywords"
          content="best institute for your global education, Best study abroad institute in kolkata, study abroad in Delhi,"
        />
      </Helmet>
      <Navbar />
      {/* <Suspense fallback={<div>Loading...</div>}> */}

      <Suspense
        fallback={
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress size={30} /><Typography variant="subtitle2" sx={{fontSize:{xs:'12px',sm:'16px'}}} ml={2} >Data is Loading...</Typography>
          </Box>
        }
      >
        <StartJourney />
        <OurServices />
        <ReadMoreAboutUs />
        <BrochureVideo />
        <Box
          className="custom-link"
          sx={{
            cursor: "pointer",
            margin: "30px 0",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Button
            onClick={handleDownload}
            sx={{
              fontSize: "14px",
              width: "300px",
              height: "50px",
              fontWeight: "600",
              textTransform: "capitalize",
              textAlign: "center",
              color: "#fff",
              borderRadius: "30px",
              backgroundColor: "#00999E",
              transition: "all 0.3s linear",
              border: "2px solid #00999E",
              "& .MuiLoadingButton-loadingIndicator": {
                color: "#000000",
                fontSize: "50px",
              },
              "&:hover": {
                backgroundColor: "#00999E",
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontWeight: 550,
                fontSize: "16px",
                padding: "5px 4px",
              }}
            >
              Download Brochure
            </Typography>
            <Icon icon="eva:download-fill" fontSize={"22px"} />
          </Button>
        </Box>
        <Box sx={{ margin: "40px 0" }}>
          <Testimonial testimonialCard={testimonialCard} />
        </Box>
        <WebinarEvent />
        <NewsComponent />
        <Box sx={{ marginTop: "40px" }}>
          <Footer />
        </Box>
      </Suspense>
    </>
  );
};

export default Home;


const testimonialCard = [
  {
    id: 1,
    icon: icon2,
    name: "Pallavi Majumder",
    about: "Doctor of Liberal Arts",
    university: "Hungarian University, Budapest",
    review:
      "With Taksheela’s support, I have received a doctoral position from Hungarian University of Fine Arts, Budapest with full scholarship from Hungarian Government & UGC with a stipend for the entire course of study of the PhD programme."
  },
  {
    id: 2,
    icon: icon4,
    name: "Ankita Shaw",
    about: "M.Sc. In Engineering",
    university: "National University of Singapore",
    review:
      "Secured full scholarship admission for Masters, all thanks to Team Taksheela! Taksheela stands out by providing enduring support until success is achieved."
  },
  {
    id: 3,
    icon: icon5,
    name: "Adrija Dutta",
    about: "MSc Environment and Development",
    university: "London School of Economics",
    review:
      "The methodical arrangement of necessary data, step by step immaculate planning and seamless coordination between the faculty and me, helped me get offer from the top ranked institution in social sciences - LSE. "
  },

  {
    id: 4,
    icon: icon8,
    name: "Yugam Surana",
    about: "Bachelors in EE & Computer Science",
    university: "University of California, Berkeley",
    review:
      "My journey with Taksheela commenced with SAT preparations until finally I scored 1520 and with constant counseling at TIE, I could get into my dream University - UC,Berkeley. "
  },
  {
    id: 5,
    icon: icon9,
    name: "Suvarup Ghosh",
    about: "MSc in Computer Science",
    university: "Ilmenau University of Technology",
    review:
      "Admitted to TU Ilmenau for my Master's in Computer Science in Germany, thanks to Taksheela Institute. Their unwavering support, especially in addressing problems, was crucial. Grateful for their exceptional effort and cooperation. "
  },
  {
    id: 6,
    icon: icon7,
    name: "Hrishi Khemka",
    about: "BSc Business Administration",
    university: "Boston University",
    review:
      "Taksheela's tirelessly assisted with even the smallest queries, guided me through the application process, and meticulously reviewed my essays. Their commitment to highlighting my interests and refining my presentation, ensured I submitted my best work."
  }
];
