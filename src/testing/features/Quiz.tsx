import { Box, Button, Container, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { quiz } from '../quizData';
import Matching from './Matching';
import SortingQuestion from './SortingQuestion';
import ChoiceQuestion from './ChoiceQuestion';
import { RootState } from '../../store';
import { addList, setDraggedItems, resetQuiz } from './quizSlice';

function Quiz() {
  const dispatch = useDispatch();
  const lists = useSelector((state: RootState) => state.lists.lists);
  const choiceAnswers = useSelector((state: RootState) => state.lists.choiceAnswers);
  const [results, setResults] = useState<string[]>([]);

  function shuffleArray(arr: string[]): string[] {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  useEffect(() => {
    quiz.forEach((item, idx) => {
      if (item.type === 'M' && item.tasks) {
        const answers = item.tasks.map(task => task.answer);
        const shuffled = shuffleArray(answers);
        dispatch(addList({ index: idx, items: shuffled }));
      } else if (item.type === 'S' && item.items) {
        const shuffled = shuffleArray(item.items);
        dispatch(addList({ index: idx, items: shuffled }));
      }
    });
  }, []);

  const handleCheck = () => {
    const newResults: string[] = [];

    quiz.forEach((quizItem, idx) => {
      if (quizItem.type === 'M') {
        const userOrder = lists[idx] || [];
        const correctAnswers = quizItem.tasks!.map(task => task.answer);
        let correctCount = 0;
        for (let i = 0; i < userOrder.length; i++) {
          if (userOrder[i] === correctAnswers[i]) correctCount++;
        }
        const isCorrect = correctCount === correctAnswers.length;
        newResults.push(`Вопрос ${idx+1} (сопоставление): ${isCorrect ? 'Верно' : 'Неверно'}`);
      }
      else if (quizItem.type === 'S') {
        const userOrder = lists[idx] || [];
        const correctOrder = quizItem.correctOrder!;
        let isCorrect = userOrder.length === correctOrder.length;
        if (isCorrect) {
          for (let i = 0; i < userOrder.length; i++) {
            if (userOrder[i] !== correctOrder[i]) {
              isCorrect = false;
              break;
            }
          }
        }
        newResults.push(`Вопрос ${idx+1} (сортировка): ${isCorrect ? 'Верно' : 'Неверно'}`);
      }
      else if (quizItem.type === 'C') {
        const userAnswer = choiceAnswers[idx];
        let isCorrect = false;
        if (!quizItem.multiple) {
          isCorrect = userAnswer === quizItem.correctChoice;
        } else {
          const correctArray = quizItem.correctChoice as string[];
          const userArray = (userAnswer as string[]) || [];
          if (userArray.length === correctArray.length && userArray.every(v => correctArray.includes(v))) {
            isCorrect = true;
          }
        }
        newResults.push(`Вопрос ${idx+1} (выбор): ${isCorrect ? 'Верно' : 'Неверно'}`);
      }
    });

    setResults(newResults);
  };

  const handleReset = () => {
    quiz.forEach((quizItem, idx) => {
      if (quizItem.type === 'M' && quizItem.tasks) {
        const answers = quizItem.tasks.map(task => task.answer);
        const shuffled = shuffleArray(answers);
        dispatch(setDraggedItems({ index: idx, items: shuffled }));
      } else if (quizItem.type === 'S' && quizItem.items) {
        const shuffled = shuffleArray(quizItem.items);
        dispatch(setDraggedItems({ index: idx, items: shuffled }));
      }
    });
    dispatch(resetQuiz());
    setResults([]);
  };

  return (
    <Container maxWidth="md">
      {quiz.map((item, idx) => (
        <Box key={item.id} component="section" sx={{ m: 2, p: 2, borderBottom: '1px solid #ccc' }}>
          <Typography variant="h5" gutterBottom>
            {idx+1}. {item.title}
          </Typography>
          {item.type === 'M' && <Matching index={idx} tasks={item.tasks!} />}
          {item.type === 'S' && <SortingQuestion index={idx} title="" />}
          {item.type === 'C' && (
            <ChoiceQuestion
              index={idx}
              title=""
              choices={item.choices!}
              multiple={item.multiple}
            />
          )}
        </Box>
      ))}

      <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 2, mb: 4 }}>
        <Button variant="contained" onClick={handleCheck}>
          Проверить
        </Button>
        <Button variant="contained" onClick={handleReset}>
          Начать снова
        </Button>
      </Box>

      {results.length > 0 && (
        <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
          <Typography variant="h6">Результаты тестирования</Typography>
          {results.map((res, i) => (
            <Typography key={i}>{res}</Typography>
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Quiz;