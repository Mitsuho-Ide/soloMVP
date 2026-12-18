import { useEffect } from "react";
import { useState } from "react";
import {
  Button,
  Center,
  Fieldset,
  Group,
  Paper,
  Rating,
  Stack,
  Textarea,
  Title,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";

export function AddList({
  prefectures,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
  setIsChanged,
  editId,
  setEditId,
  selectedPrefectureName,
  setSelectedPrefectureName,
  rating,
  setRating,
  date,
  setDate,
  comment,
  setComment,
  userId,
  setIsPrefClicked,
}) {
  const [isRegistratePushed, setIsRegistratePushed] = useState(false);

  useEffect(() => {
    if (prefectures.length >= 1 && selectedPrefectureCode) {
      setSelectedPrefectureName(
        prefectures.find(
          (prefecture) => prefecture.id === selectedPrefectureCode,
        ).japanese_name,
      );
    }
  }, [selectedPrefectureCode]);

  useEffect(() => {
    const resetDatas = () => {
      setSelectedPrefectureName(null);
      setSelectedPrefectureCode(null);
      setRating(null);
      setDate("");
      setComment("");
      setIsChanged(true);
      setIsRegistratePushed(false);
      setEditId(-1);
      setIsPrefClicked(false);
    };

    if (isRegistratePushed) {
      if (editId === -1) {
        fetch("/api/visits", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            users_id: userId,
            prefectures_id: selectedPrefectureCode,
            rating: rating,
            memo: comment,
            visited_at: date,
          }),
        }).then(() => {
          resetDatas();
        });
      } else {
        fetch("/api/visits", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: editId,
            users_id: userId,
            prefectures_id: selectedPrefectureCode,
            rating: rating,
            memo: comment,
            visited_at: date,
          }),
        }).then(() => {
          resetDatas();
        });
      }
    }
  }, [isRegistratePushed]);

  const cancelPrefecture = () => {
    setSelectedPrefectureName(null);
    setSelectedPrefectureCode(null);
    setRating(null);
    setDate("");
    setComment("");
    setEditId(-1);
    setIsPrefClicked(false);
  };

  return (
    <>
      {selectedPrefectureName ? (
        <div>
          <Fieldset>
            <Title order={2}>{selectedPrefectureName}</Title>
            <Group grow>
              <div>
                <Title order={6}>訪問日</Title>
                <DatePicker value={date} onChange={setDate} size="xs" />
              </div>
              <Stack justify="flex-start">
                <div>
                  <Title order={6}>評価</Title>
                  <Rating
                    label="評価"
                    size="lg"
                    value={rating}
                    onChange={setRating}
                  />
                </div>
                <Textarea
                  label="コメント"
                  placeholder="旅行の思い出を記入してください。"
                  autosize
                  minRows={5}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </Stack>
            </Group>
            <Group justify="flex-end">
              <Button color="gray" onClick={cancelPrefecture}>
                キャンセル
              </Button>
              <Button
                color="orange"
                onClick={() => setIsRegistratePushed(true)}
              >
                登録
              </Button>
            </Group>
          </Fieldset>
        </div>
      ) : (
        <Paper maw={1000} withBorder radius="lg">
          <Center h={300}>都道府県を選択してください。</Center>
        </Paper>
      )}
    </>
  );
}
