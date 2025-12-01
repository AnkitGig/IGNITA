import Header from "src/Component/content-component/Header";
import ParaData from "src/Component/content-component/ParaData";
import ContentContainer from "src/Component/grid-component/ContentContainer";
import ImageContainer from "src/Component/grid-component/ImageContainer";
import MainContainer from "src/Component/grid-component/MainContainer";

const imageBaseUrl = process.env.REACT_APP_IMAGE_URL

const mbbsImg1 = imageBaseUrl + "mbbsinindia.png";

const KolkataAdvantage = () => {
  return (
    <>
      <MainContainer
        dir="column-reverse"
        color={"#EFFDFF"}
        com1={<ImageContainer img={mbbsImg1} />}
        com2={
          <ContentContainer
            Header={<Header content={"Kolkata Advantage"} />}
            Content={
              <ParaData
                color={"#525560"}
                fontSize={"16px"}
                content={
                  "For students aiming to pursue a career in medicine, we are recognized as top MBBS abroad consultants in Kolkata. Our specialized services extend to becoming the premier MBBS study abroad consultancy in Kolkata, ensuring that aspiring doctors receive expert advice and guidance on securing placements in leading medical institutions worldwide. If you are searching for an overseas MBBS consultant in Kolkata, we’re here to empower you with the latest information and personalized support to start your medical journey abroad. "
                }
              />
            }
            
          />
        }
      />
    </>
  );
};
export default KolkataAdvantage;
