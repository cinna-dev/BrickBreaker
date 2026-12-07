import {
  AnimationInterface, BallInterface, PositionInterface, ShapeInterface,
} from '../types/types';
import Position from '../properties/position';
import Shape from '../properties/shape';

class Ball implements BallInterface {
	shape: ShapeInterface = new Shape();

  pos: PositionInterface = new Position();

	private static anim: AnimationInterface = new Animation(this.position);

  color: string

  constructor(x = 0, y = 0, radius: number, color: string) {
    this.position.x = x;
    this.position.y = y;
	  this.color = color;
    this.shape.radius = radius;
  }

  public get position(): PositionInterface {
	  return this.pos;
  }

  set position(position: PositionInterface) {
	  this.pos = position;
  }

  private static get animation(): AnimationInterface {
	  return this.anim;
  }

  private static set animation(animation: AnimationInterface) {
	  this.anim = animation;
  }

  public draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.shape.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
    this.anim.animate();
  }
}

export default Ball;

// this.ctx.fillStyle = '#ffffcc';
