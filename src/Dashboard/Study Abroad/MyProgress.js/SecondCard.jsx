import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Box,
  Card,
  Typography,
  createTheme,
  useMediaQuery,
} from "@mui/material";
import { useEffect, useState } from "react";
import dottedline from "../../../asset/dottedline.svg";
import "../../../globle.css";
import Third from "./Third";
import { useDispatch, useSelector } from "react-redux";
import { getStudyAbroadStatusAsync } from "src/redux/services/studyAbroadServices";
import { getPsychometricTestStatusAsync } from "src/redux/services/psycometricServices";

const SecondCard = ({ setCategoryAbout, selectedCategory, categoryAbout }) => {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);

  const ScreenFor = createTheme({
    breakpoints: {
      values: {
        s1: 806,
        s2: 956,
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1600,
      },
    },
  });

  const isSmallScreen = useMediaQuery(ScreenFor.breakpoints.down("sm"));

  const handleChangeProcess = (e, title, actionType) => {
    setCategoryAbout({
      title: title,
      actionType: actionType,
      category: selectedCategory,
    });
  };

  const { getPsychometricTestStatus } = useSelector(
    (state) => state.psychometric
  );

  const psychometricStatus = getPsychometricTestStatus?.psychometricTestStatus;

  const { dashboardData, isLoading } = useSelector(
    (state) => state.studyAbroad
  );

  useEffect(() => {
    dispatch(getStudyAbroadStatusAsync());
    dispatch(getPsychometricTestStatusAsync());
  }, [dispatch]);

  const getStatus = (value) => {
    return value === true
      ? "Completed"
      : value === false
      ? "In Progress"
      : "Not Taken";
  };

  const allData = {
    personalized: [
      {
        title: "Counselling",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.counselling),
      },
      {
        title: "Profile Building",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.profileBuilding),
      },
      {
        title: "Psychometric Test",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.psychometric),
        isApproved: !psychometricStatus,
      },
    ],

    career: [
      {
        title: "Career",
        actionType: isLoading ? "loading..." : getStatus(dashboardData?.career),
      },
    ],

    admission: [
      {
        title: "Test Preparation",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.testPreparation),
      },
      {
        title: "LORs/ Essays/ SOPs",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.admissionServices),
      },
      {
        title: "Scholarship",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.scholarship),
      },
    ],
    post: [
      {
        title: "Education Loan",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.educationLoanSupport),
      },
      {
        title: "VISA/TRAVEL & FOREX",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.visaSupportAndTravel),
      },
      {
        title: "ACCOMMODATION",
        actionType: isLoading
          ? "loading..."
          : getStatus(dashboardData?.accommodationSupport),
      },
    ],
  };

  return (
    <Box>
      <Card
        sx={{
          mt: 3,
          mb: 3,
          width: {
            xs: "100%",
            sm: "100%",
            md: "92%",
          },
          ml: {
            xs: 0,
            sm: 0,
            md: 7,
            lg: 7,
          },
          px: {
            xs: 8,
            sm: 8,
            lg: 10,
          },
          py: {
            xs: 4,
          },
          // mb:{
          //   xs :  10,
          //   sm:0,
          // },
          boxShadow: "none",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: {
              xs: "center",
              sm: "space-between",
            },
            padding: {
              xs: 0,
            },
            marginX: {
              sm: "auto",
            },
            width: {
              xs: "transparent",
            },
          }}
          gap={3}
          onClick={() => setShow(true)}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: {
                xs: "center",
                sm: "space-between",
              },
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              width: {
                xs: "100%",
              },
            }}
          >
            {allData[selectedCategory]?.map((item, index) => (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  // height : isSmallScreen ? '390px' : '230px',
                  py: {
                    lg: 3,
                    sm: 3,
                    xs: 3,
                  },
                  alignItems: "center",
                  height: {
                    xs: "300px",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: {
                      xs: "center",
                    },
                    alignItems: "center",
                    gap: {
                      xs: 1,
                      sm: 2,
                      md: 3,
                      lg: 4,
                    },
                    // padding: isSmallScreen ? "2rem .6rem" : 0,
                    flexWrap: "wrap",
                    flexDirection: {
                      xs: "column",
                      sm: "row",
                    },
                    backgroundColor: "green",
                  }}
                >
                  <Box
                    sx={{
                      width: "auto",
                      height: "125px",
                      padding: {
                        xs: "10px",
                        sm: "10px",
                        md: "10px",
                        lg: "16px",
                      },
                      gap: {
                        xs: "5px",
                        sm: "5px",
                        md: "10px",
                        lg: "20px",
                      },
                      borderRadius: "12px",
                      backgroundColor: "#00999E",
                      color: "white",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                      cursor: "pointer",
                      my: {
                        md: 3,
                        sm: 3,
                      },
                    }}
                    onClick={(e) =>
                      handleChangeProcess(e, item?.title, item?.actionType)
                    }
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "150px",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        {item?.title}
                      </Typography>
                      <Box
                        sx={{
                          bgcolor: "#B1FCFF",
                          width: "fit-content",
                          borderRadius: 5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mt: 1,
                          padding: "3px 8px",
                        }}
                      >
                        <Box
                          sx={{
                            height: "18px",
                            width: "18px",
                            border: `5px solid ${
                              item?.actionType === "In Progress"
                                ? "white"
                                : item?.actionType === "Completed"
                                ? "white"
                                : item?.actionType === "Not Taken"
                                ? "#828282"
                                : item?.actionType === "Not Required"
                                ? "white"
                                : "white"
                            }`,
                            borderRadius: "50%",
                            backgroundColor: `${
                              item?.actionType === "In Progress"
                                ? "#F67A07"
                                : item?.actionType === "Completed"
                                ? "#20CF10"
                                : item?.actionType === "Not Taken"
                                ? "#1C1C1C"
                                : item?.actionType === "Not Required"
                                ? "red"
                                : "white"
                            }`,
                            mr: 1,
                            mb: 0.3,
                          }}
                        />
                        <Typography
                          sx={{
                            color: "black",
                            fontSize: "12px",
                          }}
                        >
                          {item?.actionType}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  {index < allData[selectedCategory].length > 0 ? (
                    <Box
                      sx={{
                        color: "#00999E",
                      }}
                    >
                      {isSmallScreen ? (
                        <KeyboardArrowDownIcon />
                      ) : (
                        <ArrowForwardIosIcon />
                      )}
                    </Box>
                  ) : null}
                </Box>
                {item.title === categoryAbout.title && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItem: "center",
                        flexDirection: "column",
                        paddingTop: "20px",
                        marginRight: 8,
                      }}
                    >
                      <img
                        src={dottedline}
                        alt="dotted-line"
                        width={5}
                        height={80}
                        style={{ margin: "auto" }}
                      />
                      <KeyboardArrowDownIcon sx={{ color: "#00999E" }} />
                    </Box>
                    {show && isSmallScreen && (
                      <Box>
                        <Third categoryAbout={categoryAbout} />
                      </Box>
                    )}
                  </>
                )}
                {show && isSmallScreen && (
                  <Box>
                    <Third categoryAbout={categoryAbout} />
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </Card>
      {show && !isSmallScreen && (
        <Box>
          <Third categoryAbout={categoryAbout} />
        </Box>
      )}
    </Box>
  );
};

export default SecondCard;
