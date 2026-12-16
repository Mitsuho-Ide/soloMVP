import "./App.css";
import { useEffect, useState } from "react";
import { AppTitle } from "./AppTitle";
import { Login } from "./Login";
import { Registration } from "./Registration";
import { AfterLogin } from "./AfterLogin";

export function App() {
  const [pageStatus, setPageStatus] = useState("afterLogin");

  return (
    <>
      <AppTitle />
      {pageStatus === "login" && <Login />}
      {pageStatus === "registration" && <Registration />}
      {pageStatus === "afterLogin" && <AfterLogin />}
    </>
  );
}
