import React from "react";
import { Box, Card, Typography, Grid, Hidden } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import dottedline from "../../asset/dottedline.svg";
import ButtonComponent from "../content-component/ButtonComponent";
import TestDetailCard from "./TestExamDetailCard";

const IeltsAssissbleCard = ({ data, setContent, setSelectedIndex, selectedIndex, index }) => {
    const handleClick = () => {
        if (selectedIndex || selectedIndex === 0) {
            if (selectedIndex === index) {
                setContent(null);
                setSelectedIndex(null);
            }
            else {
                setContent(data.items);
                setSelectedIndex(index);
            }

        } else {
            setContent(data.items);
            setSelectedIndex(index);
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <Card
                sx={{
                    width: "280px",
                    height: "300px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    wordWrap: "wrap",
                    padding: "20px 0",
                    textAlign: "center",
                    fontWeight: "400",
                    fontSize: "12px",
                    cursor: "pointer",
                }}
            >
                <img src={data.img} alt={data.title} width={"70px"} />
                <Typography
                    sx={{
                        fontSize: "16px",
                        fontWeight: "600",
                        fontFamily: "Poppins",
                        padding: "10px",
                    }}
                >
                    {data?.title}
                </Typography>
                <Typography
                    sx={{
                        fontSize: "12px",
                        fontWeight: "400",
                        fontFamily: "Poppins",
                        padding: "0px 6px",
                    }}
                >
                    {data?.content}
                </Typography>
                <Box sx={{ padding: "10px 5px" }}>
                    <ButtonComponent
                        text={index === selectedIndex ? "Close" : "Read More"}
                        onClick={handleClick}
                    />
                </Box>
            </Card>

            {(index === selectedIndex) && (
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
            )}

            <Hidden mdUp>
                {(index === selectedIndex) && (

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
                            height: "auto",
                            padding: "10px",
                        }}
                    >
                        <Grid container spacing={1}>
                            {data?.items.map((item, index) => {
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
        </Box>
    );
};

export default IeltsAssissbleCard;
