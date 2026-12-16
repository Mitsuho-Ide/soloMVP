import "./App.css";
import { useEffect, useState } from "react";
import { Title } from "./Title";
import { Login } from "./Login";
import { Registration } from "./Registration";
import { AfterLogin } from "./AfterLogin";

function App() {
  const [pageStatus, setPageStatus] = useState("afterLogin");
  const [map, setMap] = useState("");
  const [selectedPrefectureCode, setSelectedPrefectureCode] = useState("");
  const [prefectures, setPrefectures] = useState({});
  const [visits, setVisits] = useState({});

  useEffect(() => {
    fetch("/api/prefectures")
      .then((res) => res.json())
      .then((data) => setPrefectures(data));
  }, []);

  console.log(prefectures);

  return (
    <>
      <Title />
      {pageStatus === "login" && <Login />}
      {pageStatus === "registration" && <Registration />}
      {pageStatus === "afterLogin" && (
        <AfterLogin
          map={map}
          setMap={setMap}
          selectedPrefectureCode={selectedPrefectureCode}
          setSelectedPrefectureCode={setSelectedPrefectureCode}
        />
      )}
    </>
  );
}

export default App;
