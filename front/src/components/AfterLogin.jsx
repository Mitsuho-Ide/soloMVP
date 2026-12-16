import { use, useEffect } from "react";
import { AddList } from "./AddList";
import { ArchivementRate } from "./ArchivementRate";
import { Map } from "./Map";
import { VisitedLists } from "./VisitedLists";
import { useState } from "react";
import { Group } from "@mantine/core";

export function AfterLogin({}) {
  const [map, setMap] = useState("");
  const [selectedPrefectureCode, setSelectedPrefectureCode] = useState(null);
  const [prefectures, setPrefectures] = useState({});
  const [visits, setVisits] = useState({});
  const [isChanged, setIsChanged] = useState(true);
  const [editId, setEditId] = useState(-1);

  useEffect(() => {
    fetch("/api/prefectures")
      .then((res) => res.json())
      .then((data) => setPrefectures(data));
  }, []);

  useEffect(() => {
    fetch("/api/visits")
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
          />
          <VisitedLists
            visits={visits}
            setIsChanged={setIsChanged}
            setEditId={setEditId}
          />
          <ArchivementRate visits={visits} />
        </div>
      </Group>
    </div>
  );
}
