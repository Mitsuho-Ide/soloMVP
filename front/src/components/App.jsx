import "./App.css";
import { useEffect, useState } from "react";
import { AppTitle } from "./AppTitle";
import { Login } from "./Login";
import { Registration } from "./Registration";
import { AfterLogin } from "./AfterLogin";
import { AppShell, Center, Text } from "@mantine/core";

export function App() {
  const [pageStatus, setPageStatus] = useState("login");
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(-1);

  useEffect(() => {
    fetch("/api/users/me")
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          setIsLoading(false);
          throw { message: "not logged in" };
        }
      })
      .then((data) => {
        setUserId(data.id);
        setPageStatus("afterLogin");
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <AppShell padding="md" header={{ height: 60 }}>
        <AppShell.Header px="md">
          {" "}
          <AppTitle
            pageStatus={pageStatus}
            setPageStatus={setPageStatus}
            setUserId={setUserId}
          />
        </AppShell.Header>
        <AppShell.Main>
          {isLoading ? (
            <Center>
              <Text>Loading...</Text>
            </Center>
          ) : (
            <div>
              {pageStatus === "login" && (
                <Login setPageStatus={setPageStatus} setUserId={setUserId} />
              )}
              {pageStatus === "registration" && (
                <Registration
                  setPageStatus={setPageStatus}
                  setUserId={setUserId}
                />
              )}
              {pageStatus === "afterLogin" && <AfterLogin userId={userId} />}
            </div>
          )}
        </AppShell.Main>
      </AppShell>
    </>
  );
}
