import { Box, Container, Grid, Typography, Hidden } from "@mui/material";
import React, { useState } from "react";
import Card from "src/Component/card-components/Card";
import IeltsAssissbleCard from "src/Component/card-components/IeltsAssissbleCard";
import Header from "src/Component/content-component/Header";
import IletAssessibleData from "src/json/IletAssissble";

const IletAssessible = () => {
    const [content, setContent] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);
    return (
        <>
            <Box
                sx={{
                    padding: "50px 0",
                    display: "flex",
                    justifyContent: "center",
                }}
                id="mbbsRules"
                minHeight={600}
            >
                <Container maxWidth="lg">
                    <Header
                        textAlign="center"
                        content="NMC Rules for Practising in India post MBBS Abroad"
                        fontSize="36px"
                    />
                    <Typography
                        sx={{
                            fontSize: "14px",
                            color: "#00999E",
                            textAlign: "center",
                        }}
                    >
                        Here are the general rules by the National Medical Commission (NMC)
                    </Typography>
                    <Grid
                        container
                        spacing={6}
                        mt={1}
                        justifyContent={"center"}
                    // border={"1px solid black"}
                    >
                        {IletAssessibleData?.map((item, index) => (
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
                                    width: "100%",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    flexDirection: "column",
                                    backgroundColor: "#ffffff",
                                    boxShadow: "0 0 10px #c7dbe6",
                                    borderRadius: "5px",
                                }}
                            >
                                <Grid container spacing={1}>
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
                                                <Card
                                                    data={item}
                                                    borderRadius="0px"
                                                    cardHeight={"200px"}
                                                    cardWidth={"200px"}
                                                    width="160px"
                                                    height="100px"
                                                    hoverHeight="22%"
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

export default IletAssessible;
