import pnLogo from "./assets/pn-logo.png";
import Header from "./components/Header";
import Scores from "./components/Score";
import  { HTML_RESULTS } from "./data.js";
import { PYTHON_RESULTS } from "./data.js";
import { JAVA_RESULTS } from "./data.js";
import { ENGLISH_RESULTS } from "./data.js";

function App() {
  return (
    <>
      {/* <header id="header">
        <img src={pnLogo} alt="PN Logo" />
        <h1>Students results for (fake batch name))</h1>
      </header> */}
      <Header className="mx-4"></Header>
      <div className="grid grid-cols-2">
         <Scores courseName="HTML" courseResults={HTML_RESULTS} />
           <Scores courseName="JAVA" courseResults={JAVA_RESULTS} />
                 <Scores courseName="PYHON" courseResults={PYTHON_RESULTS} />
                         <Scores courseName="ENGLISH" courseResults={ENGLISH_RESULTS} />
      </div>

      {/* <main className="scores-container">

        <div class="scores">
          <h1>Fake Course</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>First name 1 </td>
                <td>Last name 1 </td>
                <td>55</td>
              </tr>
              <tr>
                <td>First name 2 </td>
                <td>Last name 2 </td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main> */}
    </>
  );
}

export default App;
