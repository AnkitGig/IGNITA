import React from "react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Box, Button } from "@mui/material";
import Header from "src/Component/content-component/Header";
import { useNavigate } from "react-router";
import NavigateBeforeRoundedIcon from "@mui/icons-material/NavigateBeforeRounded";
import CustomCircularProgress from "src/Component/custom/CustomCircularProgress";

// Custom component to add small bars at each milestone
const CustomBars = ({ x, y, width, height }) => {
  const barHeight = height * 1;
  const barYPosition = y + height - barHeight;

  return (
    <rect
      x={x - width / 4}
      y={barYPosition}
      width={width / 2}
      height={barHeight}
      fill="#00999E"
      opacity={0.3}
      stroke="#ffffff"
      strokeWidth={3}
    />
  );
};

function ProgressChart({ chartData, isLoading }) {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  // Milestones 0% to 100%
  const fullMilestones = [
    { name: "Start", progress: 0 },
    { name: "Profile Building", progress: 20 },
    { name: "Career Sorting", progress: 40 },
    { name: "Admission Process", progress: 80 },
    { name: "Enrollment Form", progress: 100 },
  ];

  // Progress line up to this point
  const currentProgress = chartData?.chart || 0;
  const progressLineData = fullMilestones.filter(
    (item) => item.progress <= currentProgress
  );

  return (
    <Box
      sx={{
        width: "100%",
        backgroundColor: "#E0F7FA",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          m: "10px 0px",
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Back Button */}
        <Button
          onClick={handleBack}
          startIcon={<NavigateBeforeRoundedIcon fontSize="18px" />}
          sx={{
            backgroundColor: "#00999E",
            color: "#ffffff",
            "&:hover": {
              color: "#00999E",
              backgroundColor: "#f0f0f0",
            },
            fontWeight: 600,
            borderRadius: "5px",
            minWidth: { xs: "80px", md: "100px" },
            py: { xs: 1, md: 1.2 },
            fontSize: { xs: "0.8rem", md: "1rem" },
            left: 0,
            display: "flex",
            alignItems: "center",
          }}
        >
          Back
        </Button>

        <Box sx={{ flexGrow: 1, textAlign: "center" }}>
          <Header content={"My Progress"} />
        </Box>
      </Box>

      <Box sx={{ bgcolor: "#ffffff" }}>
        {isLoading ? (
          <CustomCircularProgress />
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={fullMilestones}
              margin={{ top: 20, right: 30, left: 30, bottom: 20 }}
            >
              {/* Gradient Fill */}
              <defs>
                <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00999E" />
                  <stop offset="100%" stopColor="#ffffff" />
                </linearGradient>
              </defs>

              <XAxis dataKey="name" tick={{ fill: "#00999E" }} />
              <Tooltip />

              {/* Progress Area */}
              <Area
                type="monotone"
                data={progressLineData}
                dataKey="progress"
                stroke="#00999E"
                fill="url(#colorProgress)"
                strokeWidth={4}
                dot={({ cx, cy }) => (
                  <g>
                    <CustomBars x={cx} y={cy} width={50} height={250 - cy} />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={10}
                      fill="#00999E"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                  </g>
                )}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </Box>

      <Box sx={{ m: "10px 0px" }}>
        <Header content={"Track Your Study Abroad Journey"} fontSize={"18px"} />
      </Box>
    </Box>
  );
}

export default ProgressChart;
