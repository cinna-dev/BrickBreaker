import {
  RenderInterface, BallInterface, CatcherInterface, RenderItems,
} from '../types/types';

class Render {
	public static canvas: HTMLCanvasElement = document.createElement('canvas');

	private static context: CanvasRenderingContext2D | null = this.canvas.getContext('2d')

	private startTime: number | undefined;

	private running = false;

	renderItems: RenderItems = [] ;

	constructor() { }

	public get renderStart(): number | undefined {
	  return this.startTime;
	}

	public set renderStart(time: number | undefined) {
	  this.startTime = time;
	}

	public get isRunning(): boolean {
	  return this.running;
	}

	public set isRunning(running: boolean) {
	  this.running = running;
	}

	public get items(): RenderItems {
	  return this.renderItems;
	}

	public set items(items: RenderItems) {
	  this.renderItems = items;
	}

	public static get ctx(): CanvasRenderingContext2D | null {
	  return this.context;
	}

	private static set ctx(ctx: CanvasRenderingContext2D | null) {
	  this.context = ctx;
	}

	public assignCanvasTo(element: HTMLElement): void {
	  element.appendChild(this.canvas);
	}

	public alignCanvasDimensionWithWindow(): void {
	  if (this.ctx) {
	    this.ctx.canvas.width = window.innerWidth;
	    this.ctx.canvas.height = window.innerHeight;
	  }
	}

	private render(): void {
	  if (this.items.length > 0) {
	    for (let i = 0; i < this.items.length; i += 1) {
	      this.items[i]?.draw(this.ctx);
	    }
	  }
	}

	private recursiveRenderLoop(): void {
	  this.isRunning = true;
	  const step = (timestamp: number) => {
	    if (this.renderStart === undefined) this.renderStart = timestamp;

	    this.render();

	    if (this.isRunning) { // Stop the animation after 2 seconds
	      window.requestAnimationFrame(step);
	    }
	  };
	  window.requestAnimationFrame(step);
	}

	start(): void {
	  this.recursiveRenderLoop();
	}

	stop(): void {
	  this.isRunning = false;
	}

	removeCanvas(): void {
	  this.canvas.remove();
	}

	drawShadows(): void {
	  let xVec1;
	  let yVec1;
	  let xVec2;
	  let yVec2;
	  let obj;
	  const gradient = this.ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.gradientsize);
	  gradient.addColorStop(0, '#888822');
	  gradient.addColorStop(0.5, '#008888');
	  gradient.addColorStop(1, '#005566');
	  this.ctx.strokeStyle = this.debugShadows ? 'darkgreen' : gradient;
	  this.ctx.fillStyle = this.debugShadows ? 'rgba(0,0,0,0)' : gradient;
	  if (this.shadowsCatcher) {
	    // this.ctx.strokeStyle = gradient
	    // this.ctx.fillStyle = gradient;

	    // Catcher Shadow//
	    xVec1 = (this.x - this.catcherX);

	    yVec1 = (this.y - this.canvas.height - this.catcherH);
	    obj = this.outOfCanvas(this.catcherX, xVec1, (this.canvas.height - this.catcherH), yVec1);
	    xVec1 = obj.endx;
	    yVec1 = obj.endy;
	    this.ctx.beginPath();

	    this.ctx.moveTo(this.catcherX, (this.canvas.height - this.catcherH));
	    this.ctx.lineTo(xVec1, yVec1);
	    xVec2 = (this.x - this.catcherX);
	    yVec2 = (this.y - (this.canvas.height - this.catcherH));
	    obj = this.outOfCanvas(this.catcherX, xVec2, (this.canvas.height - this.catcherH), yVec2);
	    xVec2 = obj.endx;
	    yVec2 = obj.endy;
	    this.ctx.lineTo(xVec2, yVec2);
	    this.ctx.lineTo(this.catcherX, this.canvas.height);
	    this.ctx.stroke();
	    this.ctx.fill();

	    this.ctx.moveTo(this.catcherX, this.canvas.height);
	    this.ctx.lineTo(xVec2, yVec2);
	    xVec1 = (this.x - (this.catcherX + this.catcherW));
	    yVec1 = (this.y - (this.canvas.height - this.catcherH));
	    obj = this.outOfCanvas((this.catcherX + this.catcherW), xVec1, (this.canvas.height - this.catcherH), yVec1);

	    xVec1 = obj.endx;
	    yVec1 = obj.endy;
	    this.ctx.lineTo(xVec1, yVec1);
	    this.ctx.lineTo((this.catcherX + this.catcherW), this.canvas.height);
	    this.ctx.fill();
	    this.ctx.stroke();

	    this.ctx.moveTo((this.catcherX + this.catcherW), this.canvas.height);
	    this.ctx.lineTo(xVec1, yVec1);
	    xVec2 = (this.x - (this.catcherX + this.catcherW));
	    yVec2 = (this.y - (this.canvas.height - this.catcherH));
	    obj = this.outOfCanvas((this.catcherX + this.catcherW), xVec2, (this.canvas.height - this.catcherH), yVec2);
	    xVec2 = obj.endx;
	    yVec2 = obj.endy;
	    this.ctx.lineTo(xVec2, yVec2);
	    this.ctx.lineTo((this.catcherX + this.catcherW), (this.canvas.height - this.catcherH));
	    this.ctx.fill();
	    this.ctx.stroke();
	    this.ctx.closePath();
	  }
	  if (this.shadows) {
	    this.bricks.forEach((brick) => {
	      if (brick.status == 0) {

	      } else {
	        // first EdgeShadow

	        // calc vector for vertex1
	        xVec1 = (this.x - brick.x);

	        yVec1 = (this.y - brick.y);

	        obj = this.outOfCanvas(brick.x, xVec1, brick.y, yVec1);
	        xVec1 = obj.endx;
	        yVec1 = obj.endy;
	        this.ctx.beginPath();

	        this.ctx.moveTo(brick.x, brick.y);
	        this.ctx.lineTo(xVec1, yVec1);
	        // calc vector for vertex2
	        xVec2 = (this.x - brick.x);

	        yVec2 = (this.y - brick.y2);

	        obj = this.outOfCanvas(brick.x, xVec2, brick.y2, yVec2);
	        xVec2 = obj.endx;
	        yVec2 = obj.endy;
	        this.ctx.lineTo(xVec2, yVec2);
	        this.ctx.lineTo(brick.x, brick.y2);
	        this.ctx.stroke();
	        this.ctx.fill();

	        // second EdgeShadow
	        this.ctx.moveTo(brick.x, brick.y2);
	        this.ctx.lineTo(xVec2, yVec2);

	        xVec1 = (this.x - brick.x2);

	        yVec1 = (this.y - brick.y2);

	        obj = this.outOfCanvas(brick.x2, xVec1, brick.y2, yVec1);
	        xVec1 = obj.endx;
	        yVec1 = obj.endy;
	        this.ctx.lineTo(xVec1, yVec1);
	        this.ctx.lineTo(brick.x2, brick.y2);

	        this.ctx.fill();
	        this.ctx.stroke();

	        // third EdgeShadow
	        this.ctx.moveTo(brick.x2, brick.y2);
	        this.ctx.lineTo(xVec1, yVec1);

	        xVec2 = (this.x - brick.x2);
	        yVec2 = (this.y - brick.y);

	        obj = this.outOfCanvas(brick.x2, xVec2, brick.y, yVec2);
	        xVec2 = obj.endx;
	        yVec2 = obj.endy;
	        this.ctx.lineTo(xVec2, yVec2);
	        this.ctx.lineTo(brick.x2, brick.y);

	        this.ctx.fill();
	        this.ctx.stroke();

	        this.ctx.closePath();
	      }
	    });
	  }
	}
}

export default Render;

// drawCanvas(x = window.innerWidth, y = window.innerHeight): void {
//   this.ctx.canvas.width = x; // 100 * 99
//   this.ctx.canvas.height = y - 56; // 100 * 88
//   this.dimensions.x = this.canvas.width / 2;
//   this.dimensions.y = this.canvas.height - 60;
//   this.brickW = ((this.canvas.width / this.brickCol) / 100) * 70;
//   this.brickOffset = (this.canvas.width - (this.brickW * this.brickCol)) / (this.brickCol + 1);
//   this.brickOffsetLeft = this.brickOffset;
//   this.brickPadding = this.brickOffset;
//   this.brickOffsetTop = 80;
//   this.catcherW = this.brickW * 3.5;
//   this.catcherSecondW = this.brickW * 3.5;
// }
