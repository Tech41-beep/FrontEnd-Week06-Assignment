



function Scores({ courseName, courseResults =[] }) {
  console.log(courseResults);
    return (
    <div className="scores-container  border border-1">
      <h2>Course: {courseName}</h2>
      <table className="table-auto border-collapse w-full">
        <thead>
          <tr>
            <th className="border px-4 py-2">First Name</th>
            <th className="border px-4 py-2">Last Name</th>
            <th className="border px-4 py-2">Score</th>
          </tr>
        </thead>
        <tbody>
          {courseResults.map((result, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{result.firstName}</td>
              <td className="border px-4 py-2">{result.lastName}</td>
             <td className ={result.score < 50 ? "warning": ""}>{result.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Scores;
  