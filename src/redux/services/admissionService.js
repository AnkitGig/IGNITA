import { createAsyncThunk } from "@reduxjs/toolkit";
import AxiosClient from "src/utils/axiosConfig";

export const getAdmissionServiceList = createAsyncThunk(
  "careerMap/getAdmissionServiceList",
  async (data, toolkit) =>
    AxiosClient({
      toolkit,
      url: "university-sort-listing/get-shortlisted-universities",
      method: "post",
      data,
    })
);

export const getScholarshipList = createAsyncThunk(
  "careerMap/getScholarshipList",
  async (data, toolkit) =>
    AxiosClient({
      toolkit,
      url: "university-sort-listing/get-scholarship-web",
      method: "post",
      data,
    })
);
