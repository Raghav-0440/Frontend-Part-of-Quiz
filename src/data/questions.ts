export type Question = {
  id: number;
  text: string;
  options: string[];
  answerIndex: number;
};

export const questions: Question[] = [
  {
    id: 1,
    text: 'What sound does a cat make?',
    options: ['Bhau-Bhau', 'Meow-Meow', 'Oink-Oink'],
    answerIndex: 1,
  },
  {
    id: 2,
    text: 'What would you probably find in your fridge?',
    options: ['Shoes', 'Ice Cream', 'Books'],
    answerIndex: 1,
  },
  {
    id: 3,
    text: 'What color are bananas?',
    options: ['Blue', 'Yellow', 'Red'],
    answerIndex: 1,
  },
  {
    id: 4,
    text: 'How many stars are in the sky?',
    options: ['Two', 'Infinite', 'One Hundred'],
    answerIndex: 1,
  },
];

