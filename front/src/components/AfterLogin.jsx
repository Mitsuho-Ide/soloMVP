import { useEffect } from "react";
import { AddList } from "./AddList";
import { ArchivementRate } from "./ArchivementRate";
import { Map } from "./Map";
import { VisitedLists } from "./VisitedLists";
import { useState } from "react";

export function AfterLogin({}) {
  const [map, setMap] = useState("");
  const [selectedPrefectureCode, setSelectedPrefectureCode] = useState(null);
  const [prefectures, setPrefectures] = useState({});
  const [visits, setVisits] = useState({});

  useEffect(() => {
    fetch("/api/prefectures")
      .then((res) => res.json())
      .then((data) => setPrefectures(data));
  }, []);

  useEffect(() => {
    fetch("/api/visits")
      .then((res) => res.json())
      .then((data) => setVisits(data));
  }, []);

  console.log(visits);

  return (
    <div>
      <Map
        map={map}
        setMap={setMap}
        selectedPrefectureCode={selectedPrefectureCode}
        setSelectedPrefectureCode={setSelectedPrefectureCode}
      />
      <ArchivementRate />
      <AddList
        prefectures={prefectures}
        selectedPrefectureCode={selectedPrefectureCode}
        setSelectedPrefectureCode={setSelectedPrefectureCode}
      />
      <VisitedLists visits={visits} />
    </div>
  );
}
