import { use, useEffect } from "react";
import { AddList } from "./AddList";
import { ArchivementRate } from "./ArchivementRate";
import { Map } from "./Map";
import { VisitedLists } from "./VisitedLists";
import { useState } from "react";
import { Center, Group, Stack, Text } from "@mantine/core";

export function AfterLogin({ userId }) {
  const [map, setMap] = useState("");
  const [selectedPrefectureCode, setSelectedPrefectureCode] = useState(null);
  const [prefectures, setPrefectures] = useState([]);
  const [visits, setVisits] = useState([]);
  const [isChanged, setIsChanged] = useState(true);
  const [editId, setEditId] = useState(-1);
  const [selectedPrefectureName, setSelectedPrefectureName] = useState(null);
  const [rating, setRating] = useState(null);
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isPrefClicked, setIsPrefClicked] = useState(false);
  const [clickedPref, setClickedPref] = useState("");

  useEffect(() => {
    fetch("/api/prefectures")
      .then((res) => res.json())
      .then((data) => {
        setPrefectures(data);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch(`/api/visits/${userId}`)
      .then((res) => res.json())
      .then((data) => setVisits(data))
      .then(() => setIsChanged(false));
  }, [isChanged]);

  useEffect(() => {
    if (prefectures.length !== 0) {
      for (const prefecture of prefectures) {
        const prefVisits = visits.filter(
          (visit) => visit.prefectures_id === prefecture.id,
        );
        const prefRatings = prefVisits.map((visit) => visit.rating);
        const maxRating = Math.max(...prefRatings);
        const pref = document.querySelector(`[data-code="${prefecture.id}"]`);
        pref.classList.remove("rating-five");
        pref.classList.remove("rating-four");
        pref.classList.remove("rating-three");
        pref.classList.remove("rating-two");
        pref.classList.remove("rating-one");
        switch (maxRating) {
          case 5:
            pref.classList.add("rating-five");
            break;
          case 4:
            pref.classList.add("rating-four");
            break;
          case 3:
            pref.classList.add("rating-three");
            break;
          case 2:
            pref.classList.add("rating-two");
            break;
          case 1:
            pref.classList.add("rating-one");
            break;
        }
      }
    }
  }, [visits]);

  return (
    <div>
      <Group align="start" gap="xl">
        <div>
          <Map
            map={map}
            setMap={setMap}
            selectedPrefectureCode={selectedPrefectureCode}
            setSelectedPrefectureCode={setSelectedPrefectureCode}
            isPrefClicked={isPrefClicked}
            setIsPrefClicked={setIsPrefClicked}
            clickedPref={clickedPref}
            setClickedPref={setClickedPref}
            setRating={setRating}
            setDate={setDate}
            setComment={setComment}
            setEditId={setEditId}
          />
        </div>
        <Stack>
          <AddList
            prefectures={prefectures}
            selectedPrefectureCode={selectedPrefectureCode}
            setSelectedPrefectureCode={setSelectedPrefectureCode}
            setIsChanged={setIsChanged}
            editId={editId}
            setEditId={setEditId}
            selectedPrefectureName={selectedPrefectureName}
            setSelectedPrefectureName={setSelectedPrefectureName}
            rating={rating}
            setRating={setRating}
            date={date}
            setDate={setDate}
            comment={comment}
            setComment={setComment}
            userId={userId}
            setIsPrefClicked={setIsPrefClicked}
          />
          <VisitedLists
            visits={visits}
            setIsChanged={setIsChanged}
            editId={editId}
            setEditId={setEditId}
            setSelectedPrefectureCode={setSelectedPrefectureCode}
            setSelectedPrefectureName={setSelectedPrefectureName}
            setRating={setRating}
            setDate={setDate}
            setComment={setComment}
            userId={userId}
            setIsPrefClicked={setIsPrefClicked}
            clickedPref={clickedPref}
            setClickedPref={setClickedPref}
          />
          <ArchivementRate visits={visits} />
        </Stack>
      </Group>
    </div>
  );
}
