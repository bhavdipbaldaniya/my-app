import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_URL }),
  tagTypes: ["Profile"],
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (user) => {
        return {
          url: "/auth/hospital_doctor_login_Signup",
          method: "POST",
          body: user,
          headers: {
            "Content-type": "application/json",
            languageid: Cookies.get("language_id") || 1,
          },
        };
      },
    }),
    selectRole: builder.mutation({
      query: (user) => {
        return {
          url: "/auth/select_role",
          method: "POST",
          body: user,
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
            languageid: Cookies.get("language_id") || 1,
          },
        };
      },
    }),

    updateProfile: builder.mutation({
      query: (user) => {
        return {
          method: "PUT",
          url: "/auth/update_profile",
          headers: {
            Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
          },
          body: user,
        };
      },
    }),
    getProfile: builder.query({
      query: () => ({
        url: "/auth/GetPatientDetails",
        method: "GET",
        headers: {
          Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
          language_id: Cookies.get("language_id") || 1,
        },
      }),
      providesTags: ["Profile"],
    }),
    getGeneralSetting: builder.query({
      query: () => ({
        url: "/auth/get_general_setting",
        method: "GET",
        headers: {
          Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
          language_id: Cookies.get("language_id") || 1,
        },
      }),
    }),

    updateGeneralSetting: builder.mutation({
      query: (user) => {
        return {
          method: "POST",
          url: "/auth/update_general_setting",
          headers: {
            Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
            languageid: Cookies.get("language_id"),
          },
          body: user,
        };
      },
    }),

    doctorEmailToken: builder.mutation({
      query: (body) => {
        return {
          method: "POST",
          url: "/auth/doctor_email_get_using_token",
          body: body,
        };
      },
    }),

    getStaffProfile: builder.query({
      query: () => ({
        url: "/hospital/get_staff_profile",
        method: "GET",
        headers: {
          Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
          language_id: Cookies.get("language_id") || 1,
        },
      }),
    }),

    updateStaffProfile: builder.mutation({
      query: ({ data }) => {
        return {
          method: "POST",
          url: "/hospital/update_staff_profile",
          body: data,
          headers: {
            Authorization: `Bearer ${Cookies.get("doctor_access_token")}`,
            languageid: Cookies.get("language_id"),
          },
        };
      },
    }),
  }),
});
export const {
  useLoginUserMutation,
  useSelectRoleMutation,
  useUpdateProfileMutation,
  useGetProfileQuery,
  useGetGeneralSettingQuery,
  useUpdateGeneralSettingMutation,
  useDoctorEmailTokenMutation,
  useGetStaffProfileQuery,
  useUpdateStaffProfileMutation,
} = authApi;
