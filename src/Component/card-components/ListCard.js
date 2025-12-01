import { Box, Card, MenuList, Typography } from "@mui/material";
import React from "react";
import { Icon } from "@iconify/react";
// import { useNavigate } from "react-router";


const ListCard = ({ data, textAlign, fontColor, fontSize, fontWeight }) => {
    // const navigate = useNavigate();

    return (
        <>
            <Card
                sx={{
                    width: "300px",
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "center",
                    flexDirection: "column",
                    padding: "10px 20px",
                    borderTop: `3px solid ${data?.topColor}`,
                }}
            >
                <Box
                    sx={{
                        margin: "5px 0",
                    }}
                >
                    <Typography fontSize={fontSize}
                        textAlign={textAlign ?? "left"}
                        fontWeight={fontWeight ?? "500"}
                        color={fontColor ?? "#000000"}>
                        {data?.title}
                    </Typography>

                </Box>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                    }}
                >
                    <MenuList>
                        {data.items?.map((item, index) => {
                            return (
                                <>
                                    <Box
                                        key={index}
                                        sx={{
                                            pr: 2,
                                            display: "flex",
                                            justifyContent: "space-between",
                                            margin: "10px 0",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: "35px",
                                                marginRight: "10px",
                                            }}
                                        >
                                            <Icon
                                                icon="material-symbols-light:check"
                                                style={{ fontSize: "25px", color: "#00999E" }}
                                            />
                                        </Box>
                                        <Typography
                                            sx={{
                                                fontSize: "13px",
                                                wordBreak: "break-word",
                                                wordWrap: "wrap",
                                                mr: 2,
                                            }}
                                        >
                                            {item}
                                        </Typography>
                                    </Box>
                                </>
                            );
                        })}
                    </MenuList>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop: "30px",
                    }}
                >

                </Box>
            </Card>
        </>
    );
};

export default ListCard;


