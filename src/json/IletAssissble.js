import img1 from "../asset/academicTraining.svg";
import img2 from "../asset/generalTraining.svg";
import canada from "../asset/canadaflag.jpg";
import nepal from "../asset/nepal.png";
import bangladesh from "../asset/bangladeshflag.png";
import russia from "../asset/russia.png";

const IletAssessibleData = [
    {
        title: "Academic Training",
        content:
            "The Academic module is suitable for those who wish to pursue higher education or professional registration in an English-speaking environment.",
        img: img1,
        items: [
            {
                title: "Nepal",

                Image: nepal,
            }, {
                title: "Bangladesh",

                Image: bangladesh,
            }, {
                title: "Russia",

                Image: russia,
            }, {
                title: "Canada",

                Image: canada,
            },

        ]
    },
    {
        title: "General Training",
        content:
            "The General Training module is ideal for candidates planning to migrate to English-speaking countries for secondary education, work experience, or training programs.",
        img: img2,
        items: [
            {
                title: "Nepal",
            }, {
                title: "Russia",

                Image: russia,
            }, {

                Image: nepal,
            }, {
                title: "Bangladesh",

                Image: bangladesh,

            },

        ]
    },
];

export default IletAssessibleData;
