import { request } from "./http";

const post = (path, body) =>
  request(path, {
    method: "POST",
    body,
  });

export const authApi = {

  /* =========================
     STUDENT AUTH
  ========================= */

  studentLogin: (payload) =>
    post("/api/Student/login", payload),

  studentSignup: (payload) =>
    post("/api/Student/register", payload),


  /* =========================
     ADMIN AUTH
  ========================= */

  adminLogin: (payload) =>
    post("/api/Admin/login", payload),

  adminSignup: (payload) =>
    post("/api/Admin/register", payload),


  /* =========================
     GOOGLE AUTH
  ========================= */

  googleLogin: (payload) =>
    post("/api/Auth/google", payload),

};