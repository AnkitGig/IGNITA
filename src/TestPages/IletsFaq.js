import React, { useState } from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Container,
    Grid,
    IconButton,
    Typography,
} from "@mui/material";
import { Icon } from "@iconify/react";
import Header from "src/Component/content-component/Header";

const IletFaq = () => {
    return (
        <Box
            sx={{
                padding: { xs: "20px 0", sm: "30px 0", md: "50px 0", lg: "50px 0" },
                background: "#EFFDFF",
            }}
        >
            <Container>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        margin: "30px 0",
                    }}
                >
                    <Header
                        content={"Frequently Asked Questions"}
                        // color="#18181B"
                        textAlign={"center"}
                        fontSize={"36px"}
                    />
                </Box>
                <Grid container spacing={3}>
                    {data?.map((item, i) => (
                        <Grid item xs={12} md={6}>
                            <AccordianCard data={item} i={i} />
                        </Grid>
                    ))}
                </Grid>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        // margin: "15px 0",
                        marginTop: "25px",
                        marginBottom: "25px",
                    }}
                ></Box>
            </Container>
        </Box>
    );
};

export default IletFaq;

const AccordianCard = ({ data, i }) => {
    const [expanded, setExpanded] = useState(null);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : null);
    };

    return (
        <Accordion
            key={i}
            expanded={expanded === `panel${i}`}
            onChange={handleChange(`panel${i}`)}
            sx={{
                background: expanded === `panel${i}` ? "#DDFEFF" : "#fff",
                borderRadius: "15px",
                boxShadow: "5px 11px 14px -4px rgba(0,0,0,0.1)",
                mb: 3,
                ":before": {
                    backgroundColor: "transparent ",
                },
                minHeight: "100px",
                alignContent: "center",
            }}
        >
            <AccordionSummary
                expandIcon={
                    expanded === `panel${i}` ? (
                        <IconButton
                            sx={{
                                background: "#00999E",
                                borderRadius: "5px",
                                ":hover": { background: "#00999E" },
                            }}
                        >
                            <Icon icon="lucide:minus" color="#fff" />
                        </IconButton>
                    ) : (
                        <IconButton
                            sx={{
                                background: "#F7F7FF",
                                borderRadius: "5px",
                                ":hover": { background: "#F7F7FF" },
                            }}
                        >
                            <Icon
                                icon="ic:baseline-add"
                                color="#00999E"
                                className="add-icon"
                            />
                        </IconButton>
                    )
                }
                aria-controls={`panel${i}-content`}
                id={`panel${i}-header`}
            >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box ml={1}>
                        <Typography
                            sx={{
                                fontSize: { sm: "20px", xs: "17px" },
                                fontWeight: "600",
                                fontFamily: "Poppins, sans-serif !important",
                                color: "#170F49",
                            }}
                        >
                            {i + 1}. {data?.title}
                        </Typography>
                    </Box>
                </Box>
            </AccordionSummary>
            <AccordionDetails>
                {data?.fees && (
                    <table
                        border="1"
                        style={{
                            borderCollapse: "collapse",
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        <thead>
                            <tr>
                                <th style={{ padding: "3px", fontSize: "16px" }}>GMAT</th>
                                <th style={{ padding: "3px", fontSize: "16px" }}>Fees</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.fees?.map((item, i) => (
                                <tr key={i}>
                                    <td style={{ padding: "3px", fontSize: "14px" }}>
                                        {item?.GMAT}
                                    </td>
                                    <td style={{ padding: "3px", fontSize: "14px" }}>
                                        {item?.FEES}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                <Typography
                    sx={{
                        ml: 1,
                        fontSize: { sm: "18px", xs: "16px" },
                        fontWeight: "500",
                        fontFamily: "Poppins, sans-serif !important",
                        color: "#6F6C90",
                    }}
                >
                    {data?.Desc}
                </Typography>
            </AccordionDetails>
        </Accordion>
    );
};

const data = [
    {
        title: "How to register for the examination?",
        Desc: (
            <>
                To book an IELTS exam, visit the official IELTS website -
                <a
                    style={{ color: "#00999E", cursor: "pointer" }}
                    href="https://www.ieltsidpindia.com/registration/ielts-test-dates-india "
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    https://www.mba.com/exams/gmat-exam
                </a>
                ,create an account, select your preferred test date and location, and complete the registration process by providing the required information and payment.
            </>
        ),
    },
    {
        title: "How much is the IELTS fee in India? ",
        Desc: "Effective February 2024, the registration fee for the IELTS Academic and General Training exam is INR 17,000. The fee for IELTS UKVI is INR 17,250, and IELTS Life Skills (A1 and B1) costs INR 16,050. Apart from these, there are other fees related to rescheduling, relocation and revaluation.",
    },
    {
        title: "Can I take the IELTS test in one day? ",
        Desc: "The Listening, Reading, and Writing sections are typically conducted on the same day. For paper-based tests, you can take IELTS speaking either on the same day or 7 days before or after your test date. However, all four sections can be taken on the same day for computer-based tests. The speaking section can be answered before or after the three parts.",

    },
    {
        title: "Can I retake the IELTS exam if I'm not satisfied with my score?",
        Desc: "Yes, you can retake the IELTS exam as many times as you wish. There is no limit to the number of times you can take the test. However, you must wait at least 3 days before retaking the test. IELTS One Skill Retake allows you to get your desired test score without retaking the full test. This is currently available only for IELTS on Computer bookings.",
    },
    {
        title: "What if I need to postpone or cancel my IELTS application?",
        Desc: "You can cancel your IELTS test registration before the test date by notifying the test center. Refund policies vary based on the timing of cancellation and exceptional circumstances.",
    },

    {
        title: "What can I bring into the IELTS test room?",
        Desc: "In the IELTS test room, only bring pens, pencils, erasers, and your passport/national ID used for registration. All other belongings, like mobile phones and watches, must be switched off and left outside. Failure to comply may lead to disqualification.",
    },
    {
        title: "How can I send my IELTS scores to institutions?",
        Desc: 'Access the IDP IELTS website and sign up. Once logged in, find and click on "Request a Test Report Form." Select your desired universities from the list or search by country.',
    },

];
