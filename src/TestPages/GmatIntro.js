import Header from "src/Component/content-component/Header";
import ParaData from "src/Component/content-component/ParaData";
import ContentContainer from "src/Component/grid-component/ContentContainer";
import ImageContainer from "src/Component/grid-component/ImageContainer";
import MainContainer from "src/Component/grid-component/MainContainer";
import gmat from "../asset/gmat1.png";


const GmatIntro = () => {
    return (
        <>
            <MainContainer
                color={"#EFFDFF"}
                com1={
                    <ContentContainer
                        Header={<Header content={"GMAT"} fontSize={"36px"} />}
                        Content={
                            <>
                                <ParaData
                                    color={"#525560"}
                                    fontSize={"16px"}
                                    content={
                                        '"Master the GMAT with focused preparation, strategic thinking, and unwavering determination. Your journey to business school success starts here!"'
                                    }
                                />
                                <ParaData
                                    color={"#525560"}
                                    fontSize={"16px"}
                                    content={
                                        'The GMAT, or Graduate Management Admission Test, is a standardised exam used by many business schools around the world as part of the admissions process for graduate-level business programs, such as MBA (Master of Business Administration) programs.'
                                    }
                                />
                            </>
                        }


                    />
                }
                com2={<ImageContainer img={gmat} />}
            />
        </>
    );
};
export default GmatIntro;
