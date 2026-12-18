import { RingProgress, Text, Title, Group } from "@mantine/core";
import { useEffect, useState } from "react";

export function ArchivementRate({ visits }) {
  const [visitsRatioArray, setVisitsRatioArray] = useState([]);
  const [allVisitsRatio, setAllVisitsRatio] = useState(null);

  const regions = [
    { region: "hokkaido", japanese_name: "北海道", num: 1 },
    { region: "tohoku", japanese_name: "東北", num: 6 },
    { region: "kanto", japanese_name: "関東", num: 7 },
    { region: "chubu", japanese_name: "中部", num: 9 },
    { region: "kinki", japanese_name: "近畿", num: 7 },
    { region: "chugoku", japanese_name: "中国", num: 5 },
    { region: "shikoku", japanese_name: "四国", num: 4 },
    { region: "kyushu", japanese_name: "九州", num: 8 },
  ];

  useEffect(() => {
    if (visits.length >= 1) {
      const uniqueVisits = visits.filter(
        (element, index, self) =>
          self.findIndex((e) => e.prefectures_id === element.prefectures_id) ===
          index,
      );

      const allRatio = Math.floor((uniqueVisits.length / 47) * 100);
      const ratioArray = regions.map((region) => {
        const count = uniqueVisits.filter(
          (visit) => visit.region === region.region,
        ).length;
        const ratio = Math.floor((count / region.num) * 100);
        region.ratio = ratio;
        return region;
      });
      setAllVisitsRatio(allRatio);
      setVisitsRatioArray(ratioArray);
    } else {
      const ratioArray = regions.map((region) => {
        region.ratio = 0;
        return region;
      });
      setAllVisitsRatio(0);
      setVisitsRatioArray(ratioArray);
    }
  }, [visits]);

  return (
    <div>
      <Title order={3}>地域別制覇率</Title>
      <Group>
        {allVisitsRatio !== null && (
          <RingProgress
            sections={[{ value: allVisitsRatio, color: "blue" }]}
            size={150}
            thickness={20}
            roundCaps
            label={
              <Text ta="center">
                全国
                <br />
                {allVisitsRatio}%
              </Text>
            }
          />
        )}
        {visitsRatioArray.length !== 0 && (
          <Group gap={0}>
            {visitsRatioArray.map((ratioObj) => {
              return (
                <RingProgress
                  key={ratioObj.region}
                  sections={[{ value: ratioObj.ratio, color: "blue" }]}
                  size={90}
                  thickness={10}
                  roundCaps
                  label={
                    <Text ta="center" size="xs">
                      {ratioObj.japanese_name}
                      <br />
                      {ratioObj.ratio}%
                    </Text>
                  }
                />
              );
            })}
          </Group>
        )}
      </Group>
    </div>
  );
}
