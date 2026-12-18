import { Button, Rating, ScrollArea, Table, Title } from "@mantine/core";
import { useEffect, useState } from "react";

export function VisitedLists({
  visits,
  setIsChanged,
  editId,
  setEditId,
  setSelectedPrefectureCode,
  setSelectedPrefectureName,
  setRating,
  setDate,
  setComment,
  userId,
  setIsPrefClicked,
  clickedPref,
  setClickedPref,
}) {
  const [deleteId, setDeleteId] = useState(-1);

  useEffect(() => {
    if (deleteId !== -1) {
      fetch("/api/visits", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: deleteId,
          users_id: userId,
        }),
      }).then(() => {
        setDeleteId(-1);
        setIsChanged(true);
      });
    }
  }, [deleteId]);

  const prefectureEdit = (visit) => {
    setEditId(visit.id);
    setSelectedPrefectureCode(visit.prefecture_id);
    setSelectedPrefectureName(visit.japanese_name);
    setRating(visit.rating);
    setDate(visit.visited_at);
    setComment(visit.memo);
    setIsPrefClicked(true);
    if (clickedPref !== "") {
      clickedPref.classList.remove("clicked-pref");
    }
    const pref = document.querySelector(
      `[data-code="${visit.prefectures_id}"]`,
    );
    pref.classList.add("clicked-pref");
    setClickedPref(pref);
  };

  const prefectureDelete = (visit) => {
    if (editId === visit.id) {
      setEditId(-1);
      setSelectedPrefectureCode(null);
      setSelectedPrefectureName(null);
      setRating(null);
      setDate("");
      setComment("");
      setIsPrefClicked(false);
      clickedPref.classList.remove("clicked-pref");
      setClickedPref("");
    }
    setDeleteId(visit.id);
  };

  return (
    <div>
      <Title order={3}>訪問先リスト</Title>
      <Table.ScrollContainer
        minWidth={300}
        maxHeight={300}
        bd="0.3px solid var(--mantine-color-default-border)"
      >
        <Table
          striped
          highlightOnHover
          withColumnBorders
          withTableBorder
          stickyHeader
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>都道府県</Table.Th>
              <Table.Th>評価</Table.Th>
              <Table.Th>コメント</Table.Th>
              <Table.Th>訪問日</Table.Th>
              <Table.Th></Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {visits.length >= 1 &&
              visits.map((visit, index) => {
                return (
                  <Table.Tr
                    key={visit.id}
                    onClick={() => prefectureEdit(visits[index])}
                  >
                    <Table.Td>{visit.japanese_name}</Table.Td>
                    <Table.Td>
                      <Rating value={visit.rating} readOnly />
                    </Table.Td>
                    <Table.Td>{visit.memo}</Table.Td>
                    <Table.Td>{visit.visited_at}</Table.Td>
                    <Table.Td>
                      <Button
                        color="red.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          prefectureDelete(visits[index]);
                        }}
                      >
                        削除
                      </Button>
                    </Table.Td>
                  </Table.Tr>
                );
              })}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </div>
  );
}
