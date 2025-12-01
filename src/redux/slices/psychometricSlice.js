import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { getPsychometricDocumentsAsync, getPsychometricTestStatusAsync, uploadPsychometricDocumentAsync } from "../services/psychometricService";


const initialState = {
  isLoading: false,       
  isSubmitting: false,    
  alert: {                
    type: "",
    message: "",
  },
  status:{},    
  uploadedDocument:{},       
};

const documentSlice = createSlice({
  name: "psychometric",
  initialState,
  reducers: {
    clearAlert(state) {
      state.alert = {
        type: "",
        message: "",
      };
    },
  },
  extraReducers: (builder) => {
    // Fetch Meetings Actions ----------
    builder.addMatcher(isAnyOf(getPsychometricTestStatusAsync.pending), (state) => {
      state.isLoading = true;
    });
    builder.addMatcher(isAnyOf(getPsychometricTestStatusAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false;
      state.status = payload?.data || {};
    });
    builder.addMatcher(isAnyOf(getPsychometricTestStatusAsync.rejected), (state) => {
      state.isLoading = false;
    });


    builder.addMatcher(isAnyOf(uploadPsychometricDocumentAsync.pending), (state) => {
      state.isLoading = true;
    });
    builder.addMatcher(isAnyOf(uploadPsychometricDocumentAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false;
    });
    builder.addMatcher(isAnyOf(uploadPsychometricDocumentAsync.rejected), (state) => {
      state.isLoading = false;
    });

  },
});

export const { clearAlert } = documentSlice.actions;
export default documentSlice.reducer;