import {
  Box,
  Button,
  Center,
  Container,
  Input,
  PasswordInput,
  Text,
  Stack,
} from "@mantine/core";
import { useEffect, useState } from "react";

export function Registration({ setPageStatus, setUserId }) {
  const [isUserRegistratePushed, setIsUserRegistratePushed] = useState(false);
  const [isRegistrationSuccess, setIsRegistrationSuccess] = useState(true);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isUserRegistratePushed) {
      fetch("/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: userName,
          password: password,
        }),
      })
        .then((res) => {
          if (res.status === 409) {
            setIsRegistrationSuccess(false);
            setIsUserRegistratePushed(false);
            throw { error: "すでに存在するIDです。" };
          }
          return res.json();
        })
        .then((data) => {
          setIsRegistrationSuccess(true);
          setIsUserRegistratePushed(false);
          setUserName("");
          setPassword("");
          setUserId(data.id);
          setPageStatus("afterLogin");
        });
    }
  }, [isUserRegistratePushed]);

  return (
    <Container maw={400} h={200} mt={100}>
      <Stack gap="xl">
        <Box
          bg="white"
          p="xl"
          bd="2px solid gray.5"
          style={{ borderRadius: "var(--mantine-radius-md)" }}
        >
          <Text>ユーザーID</Text>
          <Input
            placeholder="ユーザーID"
            mb={20}
            value={userName}
            onChange={(e) => {
              setUserName(e.target.value);
            }}
          />
          <Text>パスワード</Text>
          <PasswordInput
            placeholder="パスワード"
            mb={20}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <Center>
            <Button
              color="orange.5"
              onClick={() => {
                setIsUserRegistratePushed(true);
              }}
            >
              登録
            </Button>
          </Center>
          {!isRegistrationSuccess && (
            <Center>
              <Text className="error-message">
                すでに存在するユーザーIDです。
              </Text>
            </Center>
          )}
        </Box>
        <Center>
          <Button
            color="gray.5"
            onClick={() => {
              setPageStatus("login");
            }}
          >
            登録せずに戻る
          </Button>
        </Center>
      </Stack>
    </Container>
  );
}
