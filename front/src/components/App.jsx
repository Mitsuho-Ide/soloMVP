import "./App.css";
import { useEffect, useState } from "react";
import { Title } from "./Title";
import { Login } from "./Login";
import { Registration } from "./Registration";
import { AfterLogin } from "./AfterLogin";

export function App() {
  const [pageStatus, setPageStatus] = useState("afterLogin");

  return (
    <>
      <Title />
      {pageStatus === "login" && <Login />}
      {pageStatus === "registration" && <Registration />}
      {pageStatus === "afterLogin" && <AfterLogin />}
    </>
  );
}
