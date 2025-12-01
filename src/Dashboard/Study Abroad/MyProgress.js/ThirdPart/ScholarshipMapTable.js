import { Box, Typography, Paper, TablePagination } from "@mui/material";
import CustomCircularProgress from "src/Component/custom/CustomCircularProgress";

// Reusable status pill
const StatusPill = ({ label }) => {
  let color = "";
  switch (label) {
    case "Completed":
      color = "green";
      break;
    case "In Progress":
      color = "orange";
      break;
    case "Pending":
      color = "yellow";
      break;
    case "Not Required":
      color = "red";
      break;
    case "Yet To Start":
      color = "black";
      break;
    default:
      color = "gray";
  }

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        bgcolor: "#b2ebf2",
        px: 2,
        py: 0.5,
        borderRadius: "20px",
        fontSize: "14px",
        fontWeight: 500,
        width: "80%",
        margin: "auto",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          bgcolor: color,
        }}
      />
      {label}
    </Box>
  );
};

export default function ScholarshipMapTable({
  data,
  loading,
  page,
  rowsPerPage,
  setPage,
  setRowsPerPage,
  totalCount,
}) {
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // reset to first page
  };

  return (
    <Paper sx={{ p: 2 }}>
      {/* Header */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: 2,
          mb: 2,
        }}
      >
        <Typography sx={{ fontSize: 30 }}>University</Typography>
        <Typography
          sx={{
            bgcolor: "#0097a7",
            color: "white",
            fontWeight: 600,
            p: 1.5,
            borderRadius: "8px",
          }}
          textAlign="center"
        >
          University
        </Typography>
        <Typography
          sx={{
            bgcolor: "#0097a7",
            color: "white",
            fontWeight: 600,
            p: 1.5,
            borderRadius: "8px",
          }}
          textAlign="center"
        >
          Country
        </Typography>
        <Typography
          sx={{
            bgcolor: "#0097a7",
            color: "white",
            fontWeight: 600,
            p: 1.5,
            borderRadius: "8px",
          }}
          textAlign="center"
        >
          Others
        </Typography>
      </Box>

      {/* Body Rows */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {loading ? (
          <CustomCircularProgress />
        ) : (
          data?.result?.map((row, index) => (
            <Box
              key={index}
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Typography sx={{ fontSize: "15px", fontWeight: 600 }}>
                {row?.university || "-"}
              </Typography>
              <Box display="flex" justifyContent="center">
                <StatusPill label={row?.universityScholarship || "-"} />
              </Box>
              <Box display="flex" justifyContent="center">
                <StatusPill label={row?.countryScholarship || "-"} />
              </Box>
              <Box display="flex" justifyContent="center">
                <StatusPill label={row?.otherScholarship || "-"} />
              </Box>
            </Box>
          ))
        )}
      </Box>

      {/* Pagination */}
      <TablePagination
        component="div"
        count={totalCount || 0}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Paper>
  );
}
