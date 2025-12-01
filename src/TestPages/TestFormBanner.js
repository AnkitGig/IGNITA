import { Box, Container, Grid, Typography } from "@mui/material";
import StartJournetForm from "src/Component/form-component/StartJourney";
import MainHeader from "src/Component/content-component/MainHeader";
import TestRouteContainer from "src/Component/grid-component/TestRouteContainer";

const TestFormBanner = ({ bannerData }) => {
    return (
        <>
            <Box sx={{ backgroundColor: "#EFFDFF" }}>
                <TestRouteContainer />
                <Box sx={{ pt: "50px", }}>
                    <Container maxWidth="lg">

                        <Grid container justifyContent="center" // Centers horizontally
                            alignItems="center" >
                            <Grid item xs={12} md={6}>
                                <MainHeader
                                    color="rgba(0, 0, 0, 0.7)"
                                    textAlign="center"
                                    fontSize={"30px"}
                                    content={<><Typography
                                        variant="h2"
                                        sx={{

                                            color: "#00999E",
                                            display: "inline-block",
                                            fontWeight: "inherit",
                                            fontSize: "inherit"
                                        }}
                                    >{bannerData?.title}:{" "}</Typography> {" "}{bannerData?.content}</>} />

                            </Grid>
                            <Grid item xs={12} md={6} sx={{ display: "flex", justifyContent: "center", pb: "20px", pt: "10px" }}>
                                <Box
                                    sx={{
                                        backgroundColor: "#ffffff",
                                        width: { md: "350px", sm: "300px" },
                                        padding: "10px",
                                        height: "auto",
                                        justifyContent: "center",
                                        mt: { sm: "10px" },

                                        borderRadius: "10px",

                                        border: "1px solid #00999E",
                                        boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.2)",
                                    }}
                                >
                                    <MainHeader
                                        content={"Start Your Journey"}
                                        color={"#18181B"}
                                        fontSize={"22px"}
                                        textAlign={"center"}

                                    />
                                    <StartJournetForm />
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>
            </Box>
        </>
    );
};
export default TestFormBanner;
