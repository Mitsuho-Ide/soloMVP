import { Box, Button, Group, Title } from "@mantine/core";

export function AppTitle() {
  return (
    <Box pb={20}>
      <header>
        <Group justify="space-between" h="100%">
          <Title order={1}>あしあと47</Title>
          <Button>Logout</Button>
        </Group>
      </header>
    </Box>
  );
}
