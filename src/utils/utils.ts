export const randomNegativeNumberGen = (
  minNum: number,
  maxNum: number,
	 ): number => (Math.floor(Math.random() * 2) === 1 ? 1 : -1);

export const randomNumberGen = (
  minNum: number,
  MaxNum: number,
	 ): number => Math.floor(Math.random() * MaxNum) + minNum;

export const rgba = (
  red: number,
  green: number,
  blue: number,
  alpha: number,
): string => `rgba(${red},${green},${blue},${alpha})`;
