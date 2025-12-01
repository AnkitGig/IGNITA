import { Box, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAdmissionServiceList } from "src/redux/services/admissionService";
import AdmissionServiceMapTable from "./AdmissionServiceMapTable";

export default function AdmissionUniversityActionTypeList() {
  const dispatch = useDispatch();
  const userid = sessionStorage.getItem("userId");

  const { careerMapCouncellorList, isLoading, totalCount } = useSelector(
    (state) => state.admissionService
  );

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    dispatch(
      getAdmissionServiceList({
        page: page + 1,
        limit: rowsPerPage,
        studentId: userid,
      })
    );
  }, [dispatch, userid, page, rowsPerPage]);

  return (
    <Box mt={6}>
      <Paper elevation={3} sx={{ p: 2 }}>
        <AdmissionServiceMapTable
          data={careerMapCouncellorList}
          loading={isLoading}
          page={page}
          rowsPerPage={rowsPerPage}
          totalCount={totalCount}
          onPageChange={(event, newPage) => setPage(newPage)}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(parseInt(event.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>
    </Box>
  );
}
