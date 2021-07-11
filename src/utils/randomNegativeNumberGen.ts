const randomNegativeNumberGen = (minNum: number, maxNum: number):number => (Math.floor(Math.random() * 2) == 1 ? 1 : -1);

export default randomNegativeNumberGen;
