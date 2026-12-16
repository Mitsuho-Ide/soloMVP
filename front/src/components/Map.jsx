import { useEffect } from "react";
import "./Map.css";

export function Map({
  map,
  setMap,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
}) {
  const mapPath = "/src/assets/map-full.svg";

  useEffect(() => {
    fetch(mapPath)
      .then((res) => {
        return res.text();
      })
      .then((data) => {
        return setMap(data);
      });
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
      style={{ flexShrink: 0, width: "800px" }}
    />
  );
}
