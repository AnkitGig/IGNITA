import Header from "src/Component/content-component/Header";
import ParaData from "src/Component/content-component/ParaData";
import ContentContainer from "src/Component/grid-component/ContentContainer";
import ImageContainer from "src/Component/grid-component/ImageContainer";
import MainContainer from "src/Component/grid-component/MainContainer";
import gmat from "../asset/gmat1.png";


const UnderstandingGmat = () => {
    return (
        <>
            <MainContainer
                dir="column-reverse"
                color={"#fff"}
                com2={
                    <ContentContainer
                        Header={<Header content={"Understanding GMAT"} fontSize={"36px"} />}
                        Content={
                            <ParaData
                                color={"#525560"}
                                fontSize={"16px"}
                                content={
                                    'It is a 3 hours 7 minutes long computer-adaptive test administered in four distinct sections, namely Quantitative Reasoning, Verbal Reasoning, Integrated Reasoning, and Analytical Writing Assessment. GMAT scores are valid for five (5) years and available for reporting for up to 10 years. Results over 10 years old are not available.'
                                }
                            />
                        }
                    />
                }
                com1={<ImageContainer img={gmat} />}
            />
        </>
    );
};
export default UnderstandingGmat;
