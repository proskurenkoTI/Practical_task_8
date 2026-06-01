import React from 'react';
import {
  FormControl,
  FormLabel,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
  FormGroup,
  Box,
  Typography,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setChoiceAnswer } from './quizSlice';

interface ChoiceQuestionProps {
  index: number;
  title: string;
  choices: string[];
  multiple?: boolean;
}

const ChoiceQuestion: React.FC<ChoiceQuestionProps> = ({ index, title, choices, multiple = false }) => {
  const dispatch = useDispatch();
  const savedAnswer = useSelector((state: RootState) => state.lists.choiceAnswers[index]) as string | string[] | undefined;

  const handleSingleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setChoiceAnswer({ index, answer: event.target.value }));
  };

  const handleMultipleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const current = (savedAnswer as string[]) || [];
    let newValue: string[];
    if (current.includes(value)) {
      newValue = current.filter(v => v !== value);
    } else {
      newValue = [...current, value];
    }
    dispatch(setChoiceAnswer({ index, answer: newValue }));
  };

  return (
    <Box sx={{ mt: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>{title}</Typography>
      <FormControl component="fieldset">
        <FormLabel component="legend">Выберите вариант(ы):</FormLabel>
        {!multiple ? (
          <RadioGroup value={savedAnswer || ''} onChange={handleSingleChange}>
            {choices.map((choice, idx) => (
              <FormControlLabel key={idx} value={choice} control={<Radio />} label={choice} />
            ))}
          </RadioGroup>
        ) : (
          <FormGroup>
            {choices.map((choice, idx) => (
              <FormControlLabel
                key={idx}
                control={
                  <Checkbox
                    checked={(savedAnswer as string[] || []).includes(choice)}
                    onChange={handleMultipleChange}
                    value={choice}
                  />
                }
                label={choice}
              />
            ))}
          </FormGroup>
        )}
      </FormControl>
    </Box>
  );
};

export default ChoiceQuestion;