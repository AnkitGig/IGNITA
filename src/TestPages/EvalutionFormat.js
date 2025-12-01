import Header from "src/Component/content-component/Header";
import ParaData from "src/Component/content-component/ParaData";
import ContentContainer from "src/Component/grid-component/ContentContainer";
import ImageContainer from "src/Component/grid-component/ImageContainer";
import MainContainer from "src/Component/grid-component/MainContainer";
import gmat from "../asset/gmat1.png";


const EvalutionFormat = () => {
    return (
        <>
            <MainContainer
                color={"#EFFDFF"}
                com1={
                    <ContentContainer
                        Header={<Header content={"Evaluation Format"} fontSize={"36px"} />}
                        Content={
                            <>
                                <ParaData
                                    color={"#525560"}
                                    fontSize={"15px"}
                                    content={
                                        "The GMAT exam is scored on a scale of 200 to 800. The Quantitative and Verbal sections are scored separately, each ranging from 6-51. The Integrated Reasoning section is scored from 1 to 8, and the Analytical Writing Assessment (AWA) is scored from 0 to 6. The overall score is based on a combination of the scores from the Quantitative and Verbal sections, ranging from 200 to 800. The AWA and Integrated Reasoning scores are reported separately and do not contribute to the overall score. Additionally, test takers receive percentile rankings, which indicate how their scores compare to those of other test takers."}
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
export default EvalutionFormat;
