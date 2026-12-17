import { useEffect } from "react";
import mapSvg from "../assets/map-full.svg?raw";

export function Map({
  map,
  setMap,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
}) {
  useEffect(() => {
    setMap(mapSvg);
  }, []);

  const handleClick = (e) => {
    const pref = e.target.closest(".prefecture");
    if (!!pref) {
      setSelectedPrefectureCode(Number(pref.dataset.code));
    }
  };

  return (
    <div
      dangerouslySetInnerHTML={{ __html: map }}
      onClick={handleClick}
      style={{ flexShrink: 0, width: "500px" }}
    />
  );
}
