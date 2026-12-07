import Position from '../properties/position';
import Shape from '../properties/shape';
import { PositionInterface, ShaderBrickRenderProp, ShapeInterface } from '../types/types';
import { rgba } from '../utils/utils';

class BrickShader {
	private readonly _dist: number = window.innerHeight;

	/* offset indentation of the shaded polygon. Defines shape of the polygon */
	private readonly _offset = 15;

	// private _alpha: number;

	// private _alpha2: number;

	private _gradient: CanvasGradient;

	private _gradient2: CanvasGradient;

	private _tempFillStyle: string | CanvasGradient | CanvasPattern;

	private _shape: Shape;

	private _position: Position;

	constructor(shape: Shape, position: Position) {
	  this._shape = shape;
	  this._position = position;
	}

	private get shape(): Shape {
	  return this._shape;
	}

	private set shape(shape: Shape) {
	  this._shape = shape;
	}

	private get position(): Position {
	  return this._position;
	}

	private set position(position: Position) {
	  this._position = position;
	}

	private get gradient(): CanvasGradient {
	  return this._gradient;
	}

	private set gradient(gradient: CanvasGradient) {
	  this._gradient = gradient;
	}

	private get gradient2(): CanvasGradient {
	  return this._gradient2;
	}

	private set gradient2(gradient: CanvasGradient) {
	  this._gradient2 = gradient;
	}

	private get tempFillStyle(): string | CanvasGradient | CanvasPattern {
	  return this._tempFillStyle;
	}

	private set tempFillStyle(fillStyle: string | CanvasGradient | CanvasPattern) {
	  this._tempFillStyle = fillStyle;
	}

	private get offset(): number {
	  return this._offset;
	}

	private get dist(): number {
	  return this._dist;
	}

	private shadePoly({ ctx, lightPosition, shape }: {
	  ctx: CanvasRenderingContext2D,
	  lightPosition: Position,
		shape: Shape,
	}, callback: (lightingContext: {lightPosition: Position, shape: Shape})=> boolean): void {
	  let alpha = 0;
	  let alpha2 = 0;

	  // const isLit: boolean = lightPosition.x < this.shape.a.x;
	  const isLit: boolean = callback({ lightPosition, shape });
	  ctx.beginPath();
	  if (isLit) {
	    alpha = 1 - (Math.abs(lightPosition.x - this.shape.a.x) / this.dist);
	    alpha2 = 1 - (Math.abs(
	      lightPosition.y - (this.shape.b.y + (this.shape.height / 2)),
	    ) / this.dist);
	    alpha *= alpha2;
	    alpha = Math.min(alpha, 1);
	    this.gradient.addColorStop(0, rgba(255, 255, 255, alpha));
	    this.gradient.addColorStop(1, rgba(255, 255, 255, 0));
	    ctx.fillStyle = this.gradient;
	    ctx.strokeStyle = this.tempFillStyle;

	    /* Back Side */
	  } else {
	    alpha = this.shape.a.x / lightPosition.x;
	    alpha = Math.min(alpha, 1);
	    this.gradient2.addColorStop(1, rgba(0, 0, 0, alpha));
	    ctx.fillStyle = this.gradient2;
	    ctx.strokeStyle = rgba(0, 0, 0, 0);
	  }
	  ctx.moveTo(this.shape.a.x, this.shape.a.y);
	  ctx.lineTo((this.shape.a.x + this.offset), (this.shape.a.y + this.offset));
	  ctx.lineTo((this.shape.d.x + this.offset), (this.shape.d.y - this.offset));
	  ctx.lineTo(this.shape.d.x, this.shape.d.y);
	  // this.ctx.stroke()
	  ctx.fill();
	  ctx.closePath();
	}

	public render({
	  ctx,
	  lightPosition,
	}: ShaderBrickRenderProp): void {
	  this.tempFillStyle = ctx.fillStyle;
	  this.gradient = ctx.createRadialGradient(
	    lightPosition.x,
	    lightPosition.y,
	    0,
	    lightPosition.x,
	    lightPosition.y,
	    this.dist,
	  );
	   this.gradient2 = ctx.createRadialGradient(
	    lightPosition.x,
	    lightPosition.y,
	    0,
	    lightPosition.x,
	    lightPosition.y,
	    ctx.canvas.width + ctx.canvas.height,
	  );
	  this.gradient.addColorStop(0, 'rgba(255, 255, 255, 1');
	  this.gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
	  this.gradient2.addColorStop(0, 'rgba(0, 0, 0, 0)');
	  this.gradient2.addColorStop(1, 'rgba(0, 0, 0, 1)');
	  ctx.beginPath();

	  /**
		 * @todo implement shadePoly for each Poly side
		 */
	  // left Poly
	  if (lightPosition.x - this.shape.a.x < 0) {
	    this.shadePoly(
	      { ctx, lightPosition, shape: this.shape },
	      ({ lightPosition, shape }) => lightPosition.x < shape.a.x,
	    );
	    this.alpha = 1 - (Math.abs(lightPosition.x - shape.a) / this.dist);
	    this.alpha2 = 1 - (Math.abs(lightPosition.y - (shape.b + shape.height / 2)) / this.dist);
	    this.alpha *= this.alpha2;
	    this.alpha = Math.min(this.alpha, 1);
	    this.gradient.addColorStop(0, `rgba(255, 255, 255, ${this.alpha})`);
	    this.gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
	    ctx.fillStyle = this.gradient;
	    ctx.strokeStyle = this.tempFillStyle;
	    // backSide
	  } else {
	    this.alpha = shape.a / lightPosition.x;
	    this.alpha = Math.min(this.alpha, 1);
	    this.gradient2.addColorStop(1, `rgba(0, 0, 0, ${this.alpha})`);
	    ctx.fillStyle = this.gradient2;
	    ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
	  }
	  ctx.moveTo(shape.a, shape.b);
	  ctx.lineTo((shape.a + this.offset), (shape.b + this.offset));
	  ctx.lineTo((shape.a + this.offset), (shape.y2 - offset));
	  ctx.lineTo(brick.x, (brick.y2));
	  // this.ctx.stroke()
	  ctx.fill();
	  ctx.closePath();

	  // bottom Poly//
	  this.ctx.beginPath();
	  if (this.y - brick.y2 > 0) {
	    alpha = 1 - (Math.abs(this.y - brick.y2) / this.dist);
	    alpha2 = 1 - (Math.abs(this.x - (brick.x + this.brickW / 2)) / this.dist);
	    alpha *= alpha2;
	    alpha = Math.min(alpha, 1);
	    gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	    this.ctx.fillStyle = gradient;
	    this.ctx.strokeStyle = tempFillStyle;
	    // backSide
	  } else {
	    alpha = brick.y / this.y;
	    alpha = Math.min(alpha, 1);
	    gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	    this.ctx.fillStyle = gradient2;
	    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
	  }
	  this.ctx.moveTo(brick.x, brick.y2);
	  this.ctx.lineTo((brick.x + offset), (brick.y2 - offset));
	  this.ctx.lineTo((brick.x2 - offset), (brick.y2 - offset));
	  this.ctx.lineTo((brick.x2), (brick.y2));
	  // this.ctx.stroke()
	  this.ctx.fill();
	  this.ctx.closePath();
	  this.ctx.beginPath();

	  // right Poly
	  if (this.x - brick.x2 > 0) {
	    alpha = 1 - (Math.abs(this.x - brick.x2) / this.dist);
	    alpha2 = 1 - (Math.abs(this.y - (brick.y + this.brickH / 2)) / this.dist);
	    alpha *= alpha2;
	    alpha = Math.min(alpha, 1);
	    gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	    this.ctx.fillStyle = gradient;
	    this.ctx.strokeStyle = tempFillStyle;
	    // backSide
	  } else {
	    alpha = brick.x2 / this.x;
	    alpha = Math.min(alpha, 1);
	    gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	    this.ctx.fillStyle = gradient2;
	    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
	  }
	  this.ctx.moveTo(brick.x2, brick.y2);
	  this.ctx.lineTo((brick.x2 - offset), (brick.y2 - offset));
	  this.ctx.lineTo((brick.x2 - offset), (brick.y + offset));
	  this.ctx.lineTo((brick.x2), (brick.y));
	  // this.ctx.stroke()
	  this.ctx.fill();
	  this.ctx.closePath();
	  this.ctx.beginPath();

	  // top Poly
	  if (this.y - brick.y < 0) {
	    alpha = 1 - (Math.abs(this.y - brick.y) / this.dist);
	    alpha2 = 1 - (Math.abs(this.x - (brick.x + this.brickW / 2)) / this.dist);
	    alpha *= alpha2;
	    alpha = Math.min(alpha, 1);
	    gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	    this.ctx.fillStyle = gradient;
	    this.ctx.strokeStyle = tempFillStyle;
	    // backSide
	  } else {
	    alpha = brick.y2 / this.x;
	    alpha = Math.min(alpha, 1);
	    gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	    this.ctx.fillStyle = gradient2;
	    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
	  }
	  this.ctx.moveTo(brick.x2, brick.y);
	  this.ctx.lineTo((brick.x2 - offset), (brick.y + offset));
	  this.ctx.lineTo((brick.x + offset), (brick.y + offset));
	  this.ctx.lineTo((brick.x), (brick.y));
	  // this.ctx.stroke()
	  this.ctx.fill();
	  this.ctx.closePath();
	}
}

export default BrickShader;
