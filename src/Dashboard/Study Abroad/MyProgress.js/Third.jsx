import Edit from "src/asset/Edit_abroad.svg";
import Engineering_abroad from "src/asset/Engineering&Technology_abroad.svg";
import Location_abroad from "src/asset/Location_abroad.svg";
import Other_abroad from "src/asset/Other_abroad.svg";
import { WEB_URL } from "src/config";
import GMAT from "../../../asset/gmat.svg";
import GRE from "../../../asset/gre.svg";
import PTE from "../../../asset/pte.svg";
import SAT from "../../../asset/sat.svg";
import TOEFL from "../../../asset/toefl.svg";
import IELTS from "./../../../asset/ielts.svg";
import AdmissionUniversityActionTypeList from "./ThirdPart/AdmissionUniversityActionTypeList";
import CareerSelectedCard from "./ThirdPart/CareerSelectedCard";
import CustomSelectedPage from "./ThirdPart/CustomSelectedPage";
import EducationLoanPage from "./ThirdPart/EducationLoanPage";
import PersonalizedMentoring from "./ThirdPart/PersonalizedMentoring";
import ScholarshipMapContainer from "./ThirdPart/ScholarshipTable";
import Visa from "./ThirdPart/VisaPage";

const SelectedCardCustomData = [
  {
    title: "Selected Courses",
    data: [
      { name: "Engineering & Technology", flagUrl: Engineering_abroad },
      { name: "Engineering & Technology", flagUrl: Engineering_abroad },
      { name: "Edit", flagUrl: Edit },
    ],
  },
  {
    title: "Select EXAM",
    data: [
      { name: "", flagUrl: IELTS, path: `${WEB_URL}/test/ilets` },
      { name: "", flagUrl: TOEFL, path: `${WEB_URL}/test/toefl` },
      { name: "", flagUrl: PTE, path: `${WEB_URL}/test/pte` },
      { name: "", flagUrl: GRE, path: `${WEB_URL}/test/gre` },
      { name: "", flagUrl: GMAT, path: `${WEB_URL}/test/gmat` },
      { name: "", flagUrl: SAT, path: `${WEB_URL}/test/sat` },
    ],
  },
  {
    title: "Selected Accommodation Option",
    data: [
      { name: "University", flagUrl: Engineering_abroad },
      { name: "Rent", flagUrl: Location_abroad },
      { name: "Other", flagUrl: Other_abroad },
    ],
  },
];

export default function Third({ categoryAbout }) {
  return (
    <>
      {/* PersonalizedMentoring */}
      {categoryAbout.category === "personalized" &&
        categoryAbout.actionType !== "Not Taken" && (
          <PersonalizedMentoring
            title={categoryAbout.title}
            actionType={categoryAbout.actionType}
          />
        )}

      {/* CareerMapping */}
      {categoryAbout.category === "career" && (
        <>
          {categoryAbout.title === "Career" &&
            categoryAbout.actionType !== "Not Taken" && <CareerSelectedCard />}

          {categoryAbout.title === "Courses" &&
            categoryAbout.actionType !== "Not Taken" && (
              <CustomSelectedPage SelectedData={SelectedCardCustomData[0]} />
            )}
        </>
      )}

      {/* Admission Service */}
      {categoryAbout.category === "admission" && (
        <>
          {categoryAbout.title === "Test Preparation" &&
            categoryAbout.actionType !== "Not Taken" && (
              <CustomSelectedPage SelectedData={SelectedCardCustomData[1]} />
            )}

          {categoryAbout.title === "LORs/ Essays/ SOPs" &&
            categoryAbout.actionType !== "Not Taken" && (
              <AdmissionUniversityActionTypeList />
            )}
          {categoryAbout.title === "Scholarship" &&
            categoryAbout.actionType !== "Not Taken" && (
              <ScholarshipMapContainer />
            )}
        </>
      )}

      {/* Post Service */}
      {categoryAbout.category === "post" && (
        <>
          {categoryAbout.title === "Education Loan" &&
            categoryAbout.actionType !== "Not Taken" && <EducationLoanPage />}

          {categoryAbout.title === "VISA/TRAVEL & FOREX" &&
            categoryAbout.actionType !== "Not Taken" && <Visa />}

          {categoryAbout.title === "ACCOMMODATION" &&
            categoryAbout.actionType !== "Not Taken" && (
              <CustomSelectedPage SelectedData={SelectedCardCustomData[2]} />
            )}
        </>
      )}
    </>
  );
}
