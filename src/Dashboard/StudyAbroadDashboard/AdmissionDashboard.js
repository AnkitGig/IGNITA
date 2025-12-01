import { Box, Grid } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { getStudyAbroadStatusAsync } from "src/redux/services/studyAbroadServices";
import ProgressChart from "./ProgressChart";
import StudyAbroadCard from "./StudyAbroadCard";

const AdmissionDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { dashboardData, isLoading } = useSelector(
    (state) => state.studyAbroad
  );

  useEffect(() => {
    dispatch(getStudyAbroadStatusAsync());
  }, [dispatch]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "#4ADF86";
      case "In Progress":
        return "#FF914D";
      case "Not Taken":
        return "#333333";
      default:
        return "#333333";
    }
  };

  const getStatus = (value) => {
    return value === true
      ? "Completed"
      : value === false
      ? "In Progress"
      : "Not Taken";
  };

  const data = [
    {
      title: "PERSONALIZED MENTORING",
      subtitle: "Information and usages of your current plan",
      navigateTo: "/dashboard/studyabroad?category=personalized",
      statuses: [
        {
          label: "Counselling",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.counselling),
        },
        {
          label: "Profile Building",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.profileBuilding),
        },
        {
          label: "Psychometric Test",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.psychometric),
        },
      ].map((item) => ({ ...item, color: getStatusColor(item.status) })),
    },
    {
      title: "Career Mapping",
      subtitle: "Information and usages of your current plan",
      navigateTo: "/dashboard/studyabroad?category=career",
      statuses: [
        {
          label: "Countries",
          status: isLoading ? "loading..." : getStatus(dashboardData?.career),
        },
        {
          label: "Courses",
          status: isLoading ? "loading..." : getStatus(dashboardData?.career),
        },
        {
          label: "Universities",
          status: isLoading ? "loading..." : getStatus(dashboardData?.career),
        },
      ].map((item) => ({ ...item, color: getStatusColor(item.status) })),
    },
    {
      title: "Admission Service",
      subtitle: "Information and usages of your current plan",
      navigateTo: "/dashboard/studyabroad?category=admission",
      statuses: [
        {
          label: "Test Preparation",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.testPreparation),
        },
        {
          label: "LORs/ essays/ SOPs",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.admissionServices),
        },
        {
          label: "Scholarship",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.scholarship),
        },
      ].map((item) => ({ ...item, color: getStatusColor(item.status) })),
    },
    {
      title: "Post Enrollment Support",
      subtitle: "Information and usages of your current plan",
      navigateTo: "/dashboard/studyabroad?category=post",
      statuses: [
        {
          label: "Education Loan",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.educationLoanSupport),
        },
        {
          label: "VISA/IMMIGRATION/TRAVEL & FOREX",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.visaSupportAndTravel),
        },
        {
          label: "ACCOMMODATION",
          status: isLoading
            ? "loading..."
            : getStatus(dashboardData?.accommodationSupport),
        },
      ].map((item) => ({ ...item, color: getStatusColor(item.status) })),
    },
  ];

  return (
    <Box sx={{ margin: "40px 20px", display: "flex", flexDirection: "column" }}>
      <ProgressChart chartData={dashboardData} isLoading={isLoading} />

      <Box marginTop={"20px"}>
        <Grid container spacing={2}>
          {data.map((item, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <StudyAbroadCard
                data={item}
                onClick={() => navigate(item.navigateTo)}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default AdmissionDashboard;
