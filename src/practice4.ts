interface Person {
    name: string;
    age?: number;
}

const person: Person = {
    name: "신형구",
    age: 20,
};

interface Developer extends Person {
    skills: string[],
}

const expert: Developer = {
    name: '신형구',
    skills: ['javascript', 'react', 'typescript'],
}

type People = Person[];
const people = [expert, person];

type Color = 'red' | 'blue' | 'green';
const color: Color = 'blue';