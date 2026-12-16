import { useEffect } from "react";
import { useState } from "react";
import {
  Button,
  Fieldset,
  Group,
  Input,
  JsonInput,
  Rating,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";

export function AddList({
  prefectures,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
}) {
  const [selectedPrefectureName, setSelectedPrefectureName] = useState(null);
  const [rating, setRating] = useState(null);
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (prefectures.length >= 1 && selectedPrefectureCode) {
      setSelectedPrefectureName(
        prefectures.find(
          (prefecture) => prefecture.id === selectedPrefectureCode,
        ).japanese_name,
      );
    }
  }, [selectedPrefectureCode]);

  const cancelPrefecture = () => {
    setSelectedPrefectureName(null);
    setSelectedPrefectureCode(null);
    setRating(null);
    setDate("");
    setComment("");
  };

  console.log(date);
  console.log(rating);
  console.log(comment);
  return (
    <>
      {selectedPrefectureName ? (
        <div>
          <Fieldset>
            <Title order={2}>{selectedPrefectureName}</Title>
            <div>
              <Title order={6}>訪問日</Title>
              <DatePicker value={date} onChange={setDate} />
            </div>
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
              minRows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <Group>
              <Button color="gray" onClick={cancelPrefecture}>
                キャンセル
              </Button>
              <Button color="orange">登録</Button>
            </Group>
          </Fieldset>
        </div>
      ) : (
        <div>都道府県を選択してください。</div>
      )}
    </>
  );
}
