import { Box, Container } from "@mui/material";
import React from "react";
import Header from "src/Component/content-component/Header";

const FormatExamination = () => {
    return (
        <Box>
            <Container>
                <Box sx={{ padding: { md: "0 60px" } }}>
                    <Header
                        content={"Format Of The Examination"}
                        fontSize={"36px"}
                        textAlign={"left"}
                    />
                </Box>
                <Box sx={{ padding: { md: "30px 200px" } }}>
                    <Box
                        sx={{
                            border: "1px solid #000000",
                            borderRadius: "10px",
                        }}
                    >
                        <table style={{ borderCollapse: "collapse", width: "100%" }}>
                            <thead>
                                <tr>
                                    <th
                                        style={{
                                            padding: "10px 20px",
                                            borderRadius: "10px 0px 0px 10px",
                                            backgroundColor: "#00999E",
                                            borderRight: "1px solid black",
                                            color: "white",
                                            fontWeight: "500",
                                            width: "50%",
                                        }}
                                    >
                                        Section
                                    </th>
                                    <th
                                        style={{
                                            padding: "10px 20px",
                                            borderRadius: "0px 10px 10px 0px",
                                            backgroundColor: "#00999E",
                                            borderLeft: "1px solid black",
                                            color: "white",
                                            fontWeight: "500",
                                            width: "50%",
                                        }}
                                    >
                                        Description
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Row 1 */}
                                <tr>
                                    <td
                                        style={{
                                            borderRight: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px",
                                            textAlign: "center",
                                        }}
                                    >
                                        Analytical Writing Assessment (AWA)
                                    </td>
                                    <td
                                        style={{
                                            borderLeft: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px",
                                            textAlign: "center",
                                        }}
                                    >
                                        Analytical Writing Assessment (AWA)
                                    </td>
                                </tr>
                                {/* Row 2 */}
                                <tr>
                                    <td
                                        style={{
                                            borderRight: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px", textAlign: "center",
                                        }}
                                    >
                                        Integrated Reasoning (IR)
                                    </td>
                                    <td
                                        style={{
                                            borderLeft: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px", textAlign: "center",
                                        }}
                                    >
                                        Interpret and analyze complex data{" "}
                                    </td>
                                </tr>
                                {/* Row 3 */}
                                <tr>
                                    <td
                                        style={{
                                            borderRight: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px", textAlign: "center",
                                        }}
                                    >
                                        Optional Break
                                    </td>
                                    <td
                                        style={{
                                            borderLeft: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px", textAlign: "center",
                                        }}
                                    ></td>
                                </tr>
                                {/* Row 4 */}
                                <tr>
                                    <td
                                        style={{
                                            borderRight: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px", textAlign: "center",
                                        }}
                                    >
                                        Quantitative Reasoning
                                    </td>
                                    <td
                                        style={{
                                            borderLeft: "1px solid black",
                                            borderBottom: "1px solid black",
                                            padding: "10px 20px", textAlign: "center",
                                        }}
                                    >
                                        Solve maths problems and analyze data.
                                    </td>
                                </tr>
                                {/* Row 5 */}

                                <tr>
                                    <td
                                        style={{ borderRight: "1px solid black", padding: "10px 20px", textAlign: "center", }}
                                    >
                                        Verbal Reasoning
                                    </td>
                                    <td style={{ borderleft: "1px solid black", padding: "10px 20px", textAlign: "center", }}>
                                        Answer reading comprehension, critical reasoning, and
                                        sentence correction questions
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default FormatExamination;
