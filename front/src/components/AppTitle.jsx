import { Box, Button, Group, Title } from "@mantine/core";
import rogoImg from "../assets/megulog_rogo.png";
import { useEffect, useState } from "react";

export function AppTitle({ pageStatus, setPageStatus, setUserId }) {
  const [isLogoutClicked, setIsLogoutClicked] = useState(false);

  useEffect(() => {
    if (isLogoutClicked) {
      fetch("/api/users/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }).then((res) => {
        if (res.status === 500) {
          setIsLogoutClicked(false);
          throw { error: "ログアウトに失敗しました。" };
        }
        setIsLogoutClicked(false);
        setUserId(-1);
        setPageStatus("login");
      });
    }
  }, [isLogoutClicked]);

  return (
    <Box pb={20}>
      <header>
        <Group justify="space-between" h="100%">
          {/* <Title order={1}>あしあと47</Title> */}
          <img src={rogoImg} className="rogo-image" />
          {pageStatus === "afterLogin" && (
            <Button
              onClick={() => {
                setIsLogoutClicked(true);
              }}
            >
              Logout
            </Button>
          )}
        </Group>
      </header>
    </Box>
  );
}
