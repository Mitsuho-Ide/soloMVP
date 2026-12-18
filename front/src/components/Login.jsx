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

export function Login({ setPageStatus, setUserId }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoginClicked, setIsLoginClicked] = useState(false);

  useEffect(() => {
    if (isLoginClicked) {
      if (userName === "" || password === "") {
        setErrorMessage("IDかパスワードが空です。");
        setIsLoginClicked(false);
        return;
      }
      setErrorMessage("");
      fetch("/api/users/login", {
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
          if (res.status === 401) {
            setIsLoginClicked(false);
            setErrorMessage("ユーザーIDかパスワードが間違っています。");
            throw { error: "ユーザーIDかパスワードが間違っています。" };
          }
          return res.json();
        })
        .then((data) => {
          setIsLoginClicked(false);
          setUserName("");
          setPassword("");
          setUserId(data.id);
          setPageStatus("afterLogin");
        });
    }
  }, [isLoginClicked]);

  const loginClick = () => {
    setPageStatus("afterLogin");
  };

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
                setIsLoginClicked(true);
              }}
            >
              ログイン
            </Button>
          </Center>
          {errorMessage !== "" && (
            <Center>
              <Text className="error-message">{errorMessage}</Text>
            </Center>
          )}
        </Box>
        <Center>
          <Button
            color="blue.5"
            onClick={() => {
              setPageStatus("registration");
            }}
          >
            新規登録はこちら
          </Button>
        </Center>
      </Stack>
    </Container>
  );
}
