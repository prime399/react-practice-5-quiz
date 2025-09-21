import { useSelector, useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import axios from "./api/axios";
import { dataReceived, dataFailed } from "./store/quizSlice";
import "./App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import Error from "./components/Error";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import NextButton from "./components/NextButton";
import PrevQuestion from "./components/PrevQuestion";
import FinishScr from "./components/FinishScr";
import Timer from "./components/Timer";
import Login from "./components/Login";

function App() {
  const dispatch = useDispatch();
  const { questions, status, QuestionIndex, answer, points, secondsRemaining } =
    useSelector((state) => state.quiz);
  const { isAuthenticated } = useSelector((state) => state.user);

  const { isLoading, isError } = useQuery({
    queryKey: ["questions"],
    queryFn: async () => {
      const response = await axios.get("/questions");
      dispatch(dataReceived(response.data));
      return response.data;
    },
    onError: () => {
      dispatch(dataFailed());
    },
    enabled: isAuthenticated, // Only fetch data if authenticated
  });

  const numQue = questions.length;
  const maxPossiblePoints = questions.reduce(
    (pre, curr) => pre + curr.points,
    0
  );

  return (
    <div
      className={
        " bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900"
      }
    >
      <Header />
      <Main>
        <div className="text-center sm:py-12">
          {!isAuthenticated ? (
            <Login />
          ) : (
            <>
              {isLoading && <Loader />}
              {isError && <Error />}
              {status === "ready" && <StartScreen numQue={numQue} />}
              {status === "start" && (
                <>
                  <Question
                    question={questions[QuestionIndex]}
                    answer={answer}
                    points={points}
                    maxPossiblePoints={maxPossiblePoints}
                    QuestionIndex={QuestionIndex}
                    numQue={numQue}
                  />
                  <NextButton
                    answer={answer}
                    QuestionIndex={QuestionIndex}
                    numQue={numQue}
                  />

                  {QuestionIndex >= 1 && <PrevQuestion QuestionIndex={QuestionIndex} />}

                  <Timer secondsRemaining={secondsRemaining} />
                </>
              )}

              {status === "finished" && (
                <>
                  <FinishScr />
                </>
              )}
            </>
          )}
        </div>
      </Main>
    </div>
  );
}

export default App;
