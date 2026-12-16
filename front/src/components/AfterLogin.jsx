import { AddList } from "./AddList";
import { ArchivementRate } from "./ArchivementRate";
import { Map } from "./Map";
import { VisitedLists } from "./VisitedLists";

export function AfterLogin({
  map,
  setMap,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
}) {
  return (
    <>
      <Map
        map={map}
        setMap={setMap}
        selectedPrefectureCode={selectedPrefectureCode}
        setSelectedPrefectureCode={setSelectedPrefectureCode}
      />
      <ArchivementRate />
      <AddList />
      <VisitedLists />
    </>
  );
}
