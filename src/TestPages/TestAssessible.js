import { Box, Container, Grid,  Hidden } from "@mui/material";
import React, { useState } from "react";
import IeltsAssissbleCard from "src/Component/card-components/IeltsAssissbleCard";
import TestDetailCard from "src/Component/card-components/TestExamDetailCard";
import Header from "src/Component/content-component/Header";

const TestAssessible = ({ testAssessible }) => {
    const [content, setContent] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);
    return (
        <>
            <Box
                sx={{
                    padding: "50px 0",
                    display: "flex",
                    justifyContent: "center",
                    backgroundColor: "#fFFfFF"
                }}
                id="mbbsRules"
                minHeight={600}
            >
                <Container maxWidth="lg">
                    <Header
                        textAlign="center"
                        content="Exam Structure, Content & Features"
                    />

                    <Grid
                        container
                        spacing={6}
                        mt={1}
                        justifyContent={"center"}

                    >
                        {testAssessible?.rules?.map((item, index) => (
                            <Grid
                                item
                                key={index}
                            >
                                <IeltsAssissbleCard
                                    data={item}
                                    key={index}
                                    setContent={setContent}
                                    setSelectedIndex={setSelectedIndex}
                                    selectedIndex={selectedIndex}
                                    index={index}
                                />
                            </Grid>
                        ))}
                    </Grid>
                    <Hidden mdDown>
                        {content && (
                            <Box
                                sx={{
                                    width: "auto",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    flexDirection: "column",
                                    backgroundColor: "#ffffff",
                                    boxShadow: "0 0 10px #c7dbe6",
                                    borderRadius: "5px",
                                    height: "250px",
                                }}
                            >
                                <Grid container spacing={1} justifyContent={"center"}>
                                    {content?.map((item, index) => {
                                        return (
                                            <Grid
                                                item
                                                xs={12}
                                                sm={6}
                                                md={3}
                                                key={index}
                                                sx={{ display: "flex", justifyContent: "center" }}
                                            >
                                                <TestDetailCard
                                                    data={item}

                                                />
                                            </Grid>
                                        );
                                    })}
                                </Grid>
                            </Box>
                        )}
                    </Hidden>
                </Container>
            </Box>
        </>
    );
};

export default TestAssessible;
