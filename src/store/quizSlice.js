import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [],
  status: "loading",
  QuestionIndex: 0,
  answer: null,
  points: 0,
  secondsRemaining: 200,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    dataReceived(state, action) {
      state.questions = action.payload;
      state.status = "ready";
    },
    dataFailed(state) {
      state.status = "error";
    },
    start(state) {
      state.status = "start";
    },
    newAnswer(state, action) {
      const question = state.questions[state.QuestionIndex];
      state.answer = action.payload;
      state.points =
        action.payload === question.correctOption
          ? state.points + question.points
          : state.points;
    },
    nextQuestion(state) {
      state.QuestionIndex++;
      state.answer = null;
    },
    prevQuestion(state) {
      state.QuestionIndex--;
    },
    finish(state) {
      state.status = "finished";
    },
    tick(state) {
      state.secondsRemaining--;
      if (state.secondsRemaining === 0) {
        state.status = "finished";
      }
    },
    reset(state) {
      return initialState
    }
  },
});

export const {
  dataReceived,
  dataFailed,
  start,
  newAnswer,
  nextQuestion,
  prevQuestion,
  finish,
  tick,
  reset
} = quizSlice.actions;

export default quizSlice.reducer;
