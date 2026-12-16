export function VisitedLists({ visits }) {
  // console.log(
  //   visits.map((visit) => {
  //     return (
  //       <tr key={visit.id}>
  //         <td>{visit.japanese_name}</td>
  //         <td>{visit.rating}</td>
  //         <td>{visit.comment}</td>
  //         <td>{visit.visited_at}</td>
  //       </tr>
  //     );
  //   }),
  // );
  return (
    <table>
      <thead>
        <tr>
          <th>都道府県</th>
          <th>評価</th>
          <th>コメント</th>
          <th>訪問日</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {visits.length >= 1 &&
          visits.map((visit) => {
            return (
              <tr key={visit.id}>
                <td>{visit.japanese_name}</td>
                <td>{visit.rating}</td>
                <td>{visit.memo}</td>
                <td>{visit.visited_at}</td>
              </tr>
            );
          })}
      </tbody>
    </table>
  );
}
