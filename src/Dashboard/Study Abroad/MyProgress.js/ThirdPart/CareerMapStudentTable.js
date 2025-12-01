import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getCounsellorLogListAsync } from "src/redux/services/table";
import { Box, CircularProgress } from "@mui/material";
import dayjs from "dayjs";

export default function CareerMapStudentTable({ data, loading }) {
  const dispatch = useDispatch();
  const paginatedRows = data;

  useEffect(() => {
    dispatch(getCounsellorLogListAsync());
  }, [dispatch]);

  return (
    <>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "60vh",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ backgroundColor: "#00999E", color: "#fff" }}>
                  S.no.
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: "#00999E", color: "#fff" }}
                >
                  Country
                </TableCell>

                <TableCell
                  align="center"
                  sx={{ backgroundColor: "#00999E", color: "#fff" }}
                >
                  Courses
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: "#00999E", color: "#fff" }}
                >
                  Universities
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: "#00999E", color: "#fff" }}
                >
                  Created At
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedRows.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>

                  <TableCell align="center">{row.country || "-"}</TableCell>
                  <TableCell align="center" sx={{ maxWidth: "300px" }}>
                    {row.course || "-"}
                  </TableCell>

                  <TableCell align="center" sx={{ maxWidth: "300px" }}>
                    {row.university || "-"}
                  </TableCell>
                  <TableCell align="center">
                    {dayjs(row.createdAt).format("DD MMM YYYY") || "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {/* 
        <CustomTablePagination
          count={getCounsellorLogList?.length || 0}
          page={query.page - 1}
          rowsPerPage={query.limit}
          onPageChange={handlePageChange}
          rowsPerPageOptions={[]}
        /> */}
        </TableContainer>
      )}
    </>
  );
}
