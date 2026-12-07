import { v4 as uuid } from 'uuid';
import Shape from '../properties/shape';
import BrickShader from '../shaders/brickShader';
import type {
  ColorValue,
  DrawContext, Length, PositionX, PositionY,
} from '../types/types';

/**
 * Brick
 * @class
 * @classdesc creates a Brick Entity Instance
 */
class Brick extends Shape {
	private _shader: BrickShader;

  private _color: ColorValue

	private _lives = 0;

	private _id: string;

	/**
 *
 * @param x -PositionX
 * @param y -PositionY
 * @param width
 * @param height
 * @param color
 * @param lives
 */
	constructor(
	  x: PositionX, y: PositionY, width: Length, height: Length, color: ColorValue, lives: number,
	) {
	  super(x, y, width, height);
	  // this._shader = new BrickShader(this.shape, this.position);
	  this._color = color;
	  this._lives = lives;
	  this._id = uuid();
	}

	public get id(): string {
	  return this._id;
	}

	private set id(id: string) {
	  this._id = id;
	}

	public get color(): ColorValue {
	  return this._color;
	}

	private set color(color: ColorValue) {
	  this._color = color;
	}

	public get lives(): number {
	  return this._lives;
	}

	private set lives(lives: number) {
	  this._lives = lives;
	}

	private get shader(): BrickShader {
	  return this._shader;
	}

	private set shader(shader: BrickShader) {
	  this._shader = shader;
	}

	private getLivesColor(): string {
	  switch (this.lives) {
	    case 1: return 'green';
	    case 2: return 'blue';
	    case 3: return 'cccc00';
	    default: return 'red';
	  }
	}

	public draw({ ctx, ballPosition }: DrawContext): void {
	  this.shader.render({
	    ctx,
	    position: this.position,
	    shape: this.shape,
	    lightPosition: ballPosition,
	  });
	  // ctx.beginPath();
	  // ctx.rect(this.position.x, this.position.y, this.shape.width, this.shape.height);
	  // ctx.fillStyle = this.getLivesColor();
	  // const tempFillStyle = ctx.fillStyle;
	  // ctx.fill();
	  // ctx.closePath();
	}
}

export default Brick;
