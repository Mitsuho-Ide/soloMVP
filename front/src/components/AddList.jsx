import { useEffect } from "react";
import { useState } from "react";

export function AddList({
  prefectures,
  selectedPrefectureCode,
  setSelectedPrefectureCode,
}) {
  const [selectedPrefectureName, setSelectedPrefectureName] = useState(null);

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
  };

  return (
    <>
      {selectedPrefectureName ? (
        <div>
          <h1>{selectedPrefectureName}</h1>
          <div>
            <p>訪問日</p>
            <input type="date"></input>
          </div>
          <div>
            <p>評価</p>
            <input type="text"></input>
          </div>
          <div>
            <p>コメント</p>
            <input type="text"></input>
          </div>
          <button onClick={cancelPrefecture}>キャンセル</button>
          <button>登録</button>
        </div>
      ) : (
        <div>都道府県を選択してください。</div>
      )}
    </>
  );
}
