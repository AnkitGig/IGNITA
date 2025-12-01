/* eslint-disable no-unused-vars */
import * as Yup from "yup";

const enrollmentForm1Schema = Yup.object().shape({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  dob: Yup.date().nullable().required("Date of Birth is required"),
  gender: Yup.string().required("Gender is required"),
  academicData: Yup.array()
    .of(
      Yup.object().shape({
        academicLevel: Yup.string().required("Academic level is required"),
        marks: Yup.string()
          .required("Marks/CGPA is required")
          .matches(
            /^([1-9][0-9]?(\.\d{1,2})?|10(\.0{1,2})?|100(\.0{1,2})?)$/,
            "Invalid Marks/CGPA (should be a number between 0 and 100)"
          ),
        passingYear: Yup.string()
          .required("Expected/Year of Passing is required")
          .matches(/^(19|20)\d{2}$/, "Invalid year"),
        degree: Yup.string().required("Degree is required"),
        college: Yup.string().required("College is required"),
        university: Yup.string().required("University is required")
      })
    )
    .min(1, "At least one academic record is required"),
  permanentAddress: Yup.object().shape({
    address: Yup.string().required("Permanent Address is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
    pincode: Yup.string().required("Pincode is required")
  }),
  mailingAddress: Yup.object().shape({
    address: Yup.string().required("Mailing Address is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
    pincode: Yup.string().required("Pincode is required")
  })
});

const enrollmentForm2Schema = Yup.object().shape({
  taksheelaKnowAbout: Yup.string().required("This field is required"),
  newsPaper: Yup.string().required("Newspaper/Magazine field is required"),
  internetAt: Yup.string().required("Internet access information is required"),
  friends: Yup.array().of(
    Yup.object().shape({
      name: Yup.string().required("Friend's name is required"),
      address: Yup.string().required("Friend's address is required"),
      mobile: Yup.string().required("Friend's mobile number is required"),
      email: Yup.string()
        .email("Invalid email")
        .required("Friend's email is required")
    })
  )
});
