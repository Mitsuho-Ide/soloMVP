import { use, useEffect } from "react";
import { AddList } from "./AddList";
import { ArchivementRate } from "./ArchivementRate";
import { Map } from "./Map";
import { VisitedLists } from "./VisitedLists";
import { useState } from "react";
import { Center, Group, Text } from "@mantine/core";

export function AfterLogin({ userId }) {
  const [map, setMap] = useState("");
  const [selectedPrefectureCode, setSelectedPrefectureCode] = useState(null);
  const [prefectures, setPrefectures] = useState({});
  const [visits, setVisits] = useState({});
  const [isChanged, setIsChanged] = useState(true);
  const [editId, setEditId] = useState(-1);
  const [selectedPrefectureName, setSelectedPrefectureName] = useState(null);
  const [rating, setRating] = useState(null);
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <div>
      <Group>
        <div>
          <Map
            map={map}
            setMap={setMap}
            selectedPrefectureCode={selectedPrefectureCode}
            setSelectedPrefectureCode={setSelectedPrefectureCode}
          />
        </div>
        <div>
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
          />
          <VisitedLists
            visits={visits}
            setIsChanged={setIsChanged}
            setEditId={setEditId}
            setSelectedPrefectureCode={setSelectedPrefectureCode}
            setSelectedPrefectureName={setSelectedPrefectureName}
            setRating={setRating}
            setDate={setDate}
            setComment={setComment}
            userId={userId}
          />
          <ArchivementRate visits={visits} />
        </div>
      </Group>
    </div>
  );
}
