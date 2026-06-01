import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ListsState {
  lists: string[][];            
  choiceAnswers: (string | string[])[];
}

const initialState: ListsState = {
  lists: [],
  choiceAnswers: [],            
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    addList: (state, action: PayloadAction<{ index: number; items: string[] }>) => {
      const { index, items } = action.payload;
      state.lists.splice(index, 0, items);
    },
    setDraggedItems: (state, action: PayloadAction<{ index: number; items: string[] }>) => {
      const { index, items } = action.payload;
      if (index >= 0 && index < state.lists.length) {
        state.lists[index] = items;
      }
    },
    setChoiceAnswer: (state, action: PayloadAction<{ index: number; answer: string | string[] }>) => {
      const { index, answer } = action.payload;
      state.choiceAnswers[index] = answer;
    },
    resetQuiz: (state) => {
      state.lists = [];
      state.choiceAnswers = [];
    },
  },
});

export const { addList, setDraggedItems, setChoiceAnswer, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;