import { useEffect, useState } from "react";
import mapSvg from "../assets/map-full.svg?raw";
import { Center, Group, Stack, Text } from "@mantine/core";

export function Map({
  map,
  setMap,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
  isPrefClicked,
  setIsPrefClicked,
  clickedPref,
  setClickedPref,
  setRating,
  setDate,
  setComment,
  setEditId,
}) {
  useEffect(() => {
    setMap(mapSvg);
  }, []);

  const handleClick = (e) => {
    const pref = e.target.closest(".prefecture");
    if (!!pref) {
      if (clickedPref !== "") {
        clickedPref.classList.remove("clicked-pref");
      }
      setClickedPref(pref);
      pref.classList.add("clicked-pref");
      setIsPrefClicked(true);
      setSelectedPrefectureCode(Number(pref.dataset.code));
      setRating(null);
      setDate("");
      setComment("");
      setEditId(-1);
    }
  };

  useEffect(() => {
    if (!isPrefClicked && clickedPref !== "") {
      clickedPref.classList.remove("clicked-pref");
      setClickedPref("");
    }
  }, [isPrefClicked]);

  return (
    <div>
      <div
        dangerouslySetInnerHTML={{ __html: map }}
        onClick={handleClick}
        style={{ flexShrink: 0, width: "500px" }}
      />
      <Center>
        <Stack>
          <Group gap={30}>
            <Group gap={0}>
              <Text>未訪問：</Text>
              <Text className="nonvisit-text">■</Text>
            </Group>
            <Group gap={0}>
              <Text>評価1：</Text>
              <Text className="rating-one-text">■</Text>
            </Group>
            <Group gap={0}>
              <Text>評価2：</Text>
              <Text className="rating-two-text">■</Text>
            </Group>
          </Group>
          <Group gap={30}>
            <Group gap={0}>
              <Text>評価3：</Text>
              <Text className="rating-three-text">■</Text>
            </Group>
            <Group gap={0}>
              <Text>評価4：</Text>
              <Text className="rating-four-text">■</Text>
            </Group>
            <Group gap={0}>
              <Text>評価5：</Text>
              <Text className="rating-five-text">■</Text>
            </Group>
          </Group>
        </Stack>
      </Center>
    </div>
  );
}
