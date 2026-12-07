import Color from '../shaders/color';
import { Length } from '../types/types';
import { randomNumberGen } from '../utils/utils';
import Brick from './brick';

class Grid {
	padding: Length = 0

	columns = 1

	private _rows = 1

	private _columnWidth: Length = 0;

	private _brickCount = 0;

	constructor(padding: number, columns: number, rows: number) {
	  this.padding = padding;
	  this.columns = columns;
	  this._rows = rows;
	  this._columnWidth = (window.innerWidth / columns) - ((columns + 1) * padding);
	  this._brickCount = 0;
	  this.brickCount = rows * columns;
	}

	private get rows(): number {
	  return this._rows;
	}

	private set rows(rows: number) {
	  this._rows = rows;
	}

	public get columnWidth(): Length {
	  return this._columnWidth;
	}

	private set columnWidth(columnWidth: Length) {
	  this._columnWidth = columnWidth;
	}

	public get brickCount(): number {
	  return this._brickCount;
	}

	private set brickCount(brickCount: number) {
	  this._brickCount = brickCount;
	}

	public getBricks() :Brick[] {
	  const bricks: Brick[] = [];
	  for (let r: number = this.rows; r >= 0; r -= 1) {
	    for (let c: number = this.columns; c >= 0; c -= 1) {
	      bricks.push(
	        new Brick(
	          this.padding + (c * this.columnWidth),
	          this.padding + (r * this.padding),
	          this.columnWidth,
	          this.padding,
	          Color.colorValues(187, 187, 187, 0),
	          randomNumberGen(1, 4),
	        ),
	      );
	    }
	  }
	  return bricks;
	}
}

export default Grid;

// bricks.push({
//   // push coordinates of the pivot point for each brick
//   x: (c * (this.brickW + this.brickPadding)) + this.brickOffsetLeft,
//   y: (r * (this.brickH + this.brickPadding)) + this.brickOffsetTop,
//   x2: ((c * (this.brickW + this.brickPadding)) + this.brickOffsetLeft) + this.brickW,
//   y2: ((r * (this.brickH + this.brickPadding)) + this.brickOffsetTop) + this.brickH,
//   status: 1,
//   lives: callback(1, 4),
//   collisionBrickWTemp: false,
// });
