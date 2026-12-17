import "./App.css";
import { useEffect, useState } from "react";
import { AppTitle } from "./AppTitle";
import { Login } from "./Login";
import { Registration } from "./Registration";
import { AfterLogin } from "./AfterLogin";
import { Center, Text } from "@mantine/core";

export function App() {
  const [pageStatus, setPageStatus] = useState("login");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users/me").then((res) => {
      if (res.ok) {
        console.log("testing");
        setPageStatus("afterLogin");
      }
      setIsLoading(false);
    });
  }, []);

  return (
    <>
      <AppTitle pageStatus={pageStatus} setPageStatus={setPageStatus} />
      {isLoading ? (
        <Center>
          <Text>Loading...</Text>
        </Center>
      ) : (
        <div>
          {pageStatus === "login" && <Login setPageStatus={setPageStatus} />}
          {pageStatus === "registration" && (
            <Registration setPageStatus={setPageStatus} />
          )}
          {pageStatus === "afterLogin" && <AfterLogin />}
        </div>
      )}
    </>
  );
}
