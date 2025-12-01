import { createAsyncThunk } from "@reduxjs/toolkit";
import AxiosClient from "src/utils/axiosConfig";

export const getCounsellorLogListAsync = createAsyncThunk(
  "getCounsellorLogListAsync",
  async (data, toolkit) =>
    AxiosClient({
      toolkit,
      url: "student-personal-counsellor-log/web",
      method: "get",
      data,
    })
);

export const CreateTableAsync = createAsyncThunk(
  "CreateTableAsync",
  async (data, toolkit) =>
    AxiosClient({
      toolkit,
      url: "student-personal-counsellor-log/create",
      method: "post",
      data,
    })
);
