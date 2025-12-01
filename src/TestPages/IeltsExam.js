
import { Box, Container, Grid } from "@mui/material";
import ListCard from "src/Component/card-components/ListCard";
import Header from "src/Component/content-component/Header";
import IletExamData from "src/json/IletExamData";


const IletsExam = () => {
    return (
        <>
            <Box> <Box
                sx={{
                    width: '100%',
                    backgroundColor: '#effdff',
                    padding: { xs: "20px 0", md: '50px 0' },
                }}
                id="ug-pg"
            >
                <Container>
                    <Box
                        sx={{ display: "flex", justifyContent: "center", margin: { xs: "10px 0", md: "30px 0" } }}>

                        <Header
                            textAlign="center"
                            content="Key differences between computer-based and paper-based versions of the IELTS exam"
                            fontSize={"36px"}
                        />
                    </Box>


                    <Grid container sx={{ display: "flex", justifyContent: "center" }}>
                        {IletExamData?.map((ilet, index) => {
                            return (
                                <>
                                    <Grid
                                        item
                                        xs={12}
                                        sm={6}
                                        // md={6}
                                        key={index}
                                        sx={{ display: "flex", justifyContent: "center" }}
                                    >
                                        <ListCard
                                            data={ilet}
                                      
                                        />
                                    </Grid>
                                </>
                            );
                        })}
                    </Grid>

                </Container>
            </Box></Box>
        </>
    );
};
export default IletsExam;
