const imageBaseUrl = process.env.REACT_APP_IMAGE_URL

const Aspect1 = imageBaseUrl + "image/Duration.png";
const Aspect2 = imageBaseUrl + "image/Eligibility.png";
const Aspect3 = imageBaseUrl + "image/Eligibility.png";
const Aspect4 = imageBaseUrl + "image/CostofLiving.png";
const Aspect5 = imageBaseUrl + "image/TuitionFees.png";
const Aspect6 = imageBaseUrl + "image/Average Salary.png";
const Aspect7 = imageBaseUrl + "image/Cost of Living.png";

const AspectData = [
  {
    title: "Duration",
    items: [
      "Duration: Typically 4.5 to 5.5 years, including 1 year of internship",
    ],
    Image: Aspect1,
  },
  {
    title: "Eligibility",
    items: [
      "Completion of high school education (equivalent to 10+2) with Science stream (Physics, Chemistry, Biology)",
    ],
    Image: Aspect2,
  },
  {
    title: "Test Accepted",
    items: [
      " Various universities may conduct their own entrance exams, while others may admit based on high school performance",
    ],
    Image: Aspect3,
  },
  {
    title: "Tuition Fees",
    items: [
      "Tuition fees vary by university and can range from NPR 3,00,000 to NPR 25,00,000 for the entire program (Write in INR)",
    ],
    Image: Aspect4,
  },
  {
    title: "Average Salary",
    items: [
      "Average salary for a medical practitioner in Nepal is around NPR 40,000 to NPR 60,000 per month",
    ],
    Image: Aspect5,
  },
  {
    title: "Cost of Living",
    items: [
      " Cost of living varies depending on the city and lifestyle, estimated at around NPR 20,000 to NPR 40,000 per month for students",
    ],
    Image: Aspect6,
  },
  {
    title: "Scholarships",
    items: [
      "Various scholarships and financial aid options are available for Nepalese students, offered by universities, government, and private organisations",
    ],
    Image: Aspect7,
  },
];

export default AspectData;
