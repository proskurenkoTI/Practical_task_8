
export type tTasks = {
  question: string;
  answer: string;
}[];

export type tQuizItem = {
  id: number;
  type: 'M' | 'S' | 'C'; 
  title: string;
  tasks?: tTasks;          
  items?: string[];        
  correctOrder?: string[]; 
  choices?: string[];      
  correctChoice?: string | string[];
  multiple?: boolean;      
};

export const quiz: tQuizItem[] = [
  {
    id: 1,
    type: 'M',
    title: 'Сопоставьте модель автомобиля со страной производства',
    tasks: [
      { question: 'Toyota Land Cruiser 300', answer: 'Япония' },
      { question: 'Land Rover Defender', answer: 'Великобритания' },
      { question: 'BMW X5', answer: 'Германия' },
      { question: 'Jeep Wrangler Rubicon', answer: 'США' },
      { question: 'Lada Niva Legend', answer: 'Россия' },
    ],
  },

  {
    id: 2,
    type: 'M',
    title: 'Сопоставьте модель с её мощностью (л.с.)',
    tasks: [
      { question: 'Mercedes-Benz G63 AMG 4x4²', answer: '585' },
      { question: 'Rivian R1S', answer: '850' },
      { question: 'Ford Bronco Raptor', answer: '418' },
      { question: 'УАЗ Патриот', answer: '149' },
      { question: 'Subaru WRX STI', answer: '305' },
    ],
  },
  {
    id: 3,
    type: 'S',
    title: 'Упорядочите автомобили по году выпуска: от самого старого к самому новому',
    items: ['Lada Niva Legend', 'Nissan Patrol', 'Toyota Land Cruiser 300', 'Ford Bronco Raptor', 'Genesis G70 3.3T'],
    correctOrder: ['Lada Niva Legend', 'Nissan Patrol', 'Toyota Land Cruiser 300', 'Ford Bronco Raptor', 'Genesis G70 3.3T'],
  },
  {
    id: 4,
    type: 'S',
    title: 'Упорядочите автомобили по величине клиренса (мм): от самого большого к самому маленькому',
    items: ['Mercedes-Benz G63 AMG 4x4²', 'Jeep Wrangler (Xtreme Recon)', 'Ford Bronco Raptor', 'Toyota Land Cruiser 300', 'Subaru Outback'],
    correctOrder: ['Mercedes-Benz G63 AMG 4x4²', 'Ford Bronco Raptor', 'Jeep Wrangler (Xtreme Recon)', 'Toyota Land Cruiser 300', 'Subaru Outback'],
  },
  {
    id: 5,
    type: 'C',
    title: 'Какой автомобиль обладает наибольшей мощностью (л.с.) среди представленных?',
    choices: ['Ferrari 296 GTB ', 'Nissan GT-R Nismo ', 'Rivian R1S ', 'Maserati MC20'],
    correctChoice: 'Rivian R1S',
    multiple: false,
  },
  {
    id: 6,
    type: 'C',
    title: 'Какие из перечисленных автомобилей производятся в России?',
    choices: ['Lada Niva Legend', 'УАЗ Патриот', 'Aurus Komendant', 'Kia Mohave', 'Toyota Land Cruiser 300'],
    correctChoice: ['Lada Niva Legend', 'УАЗ Патриот', 'Aurus Komendant'],
    multiple: true,
  },
];