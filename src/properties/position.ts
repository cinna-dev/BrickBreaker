import { PositionInterface } from '../types/types';

class Position implements PositionInterface {
	x:number;

	y:number;

	constructor(x = 0, y = 0) {
	  this.x = x;
	  this.y = y;
	}

	setX(x:number):void {
	  this.x = x;
	}

	setY(y:number):void {
	  this.y = y;
	}
}

export default Position;
