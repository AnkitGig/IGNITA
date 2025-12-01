import { CircularProgress } from "@mui/material";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import dayjs from "dayjs";
import * as React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomTablePagination from "src/Component/customtablepagination/CustomTablePagination";
import { getCounsellorLogListAsync } from "src/redux/services/table";

export default function BasicTable() {
  const dispatch = useDispatch();

  const { getCounsellorLogList, isLoading } = useSelector(
    (store) => store.counsellorList
  );

  // Corrected default query with limit = 6
  const DEFAULT_QUERY = { page: 1, limit: 10 };
  const [query, setQuery] = React.useState(DEFAULT_QUERY);

  const handlePageChange = (event, newPage) => {
    setQuery((prev) => ({
      ...prev,
      page: newPage + 1,
    }));
  };

  useEffect(() => {
    dispatch(getCounsellorLogListAsync());
  }, [dispatch]);

  // Pagination logic to slice the data
  const startIndex = (query.page - 1) * query.limit;
  const endIndex = startIndex + query.limit;
  const paginatedRows = getCounsellorLogList?.slice(startIndex, endIndex) || [];

  return (
    <>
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
                Student Name
              </TableCell>
              <TableCell
                align="center"
                sx={{ backgroundColor: "#00999E", color: "#fff" }}
              >
                Counsellor Name
              </TableCell>
              <TableCell
                align="center"
                sx={{ backgroundColor: "#00999E", color: "#fff" }}
              >
                Assign Date
              </TableCell>
              <TableCell
                align="center"
                sx={{ backgroundColor: "#00999E", color: "#fff" }}
              >
                Created By
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <CircularProgress size={24} sx={{ color: "#00999E" }} />
                </TableCell>
              </TableRow>
            ) : (
              paginatedRows.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{startIndex + index + 1}</TableCell>
                  <TableCell align="center">{row.studentName}</TableCell>
                  <TableCell align="center">{row.counsellorName}</TableCell>
                  <TableCell align="center">
                    {dayjs(row.assignedDate).format("DD/MM/YYYY hh:mm a")}
                  </TableCell>
                  <TableCell align="center">{row.createdBy}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <CustomTablePagination
          count={getCounsellorLogList?.length || 0}
          page={query.page - 1}
          rowsPerPage={query.limit}
          onPageChange={handlePageChange}
          rowsPerPageOptions={[]}
        />
      </TableContainer>
    </>
  );
}
