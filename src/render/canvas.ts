type Dimensions = {
	x: number | null;
	y: number | null;
}

class Canvas {
	canvas: HTMLCanvasElement = document.createElement('canvas');

	ctx: CanvasRenderingContext2D | null;

	dimensions: Dimensions = { x: null, y: null };

	element: HTMLElement;

	constructor(element: HTMLElement) {
	  this.element = element;
	  this.ctx = this.canvas.getContext('2d');
	  this.canvas.id = 'canvas';
	}

	assignCanvasTo(element: HTMLElement | undefined): void {
	  if (element) this.element.appendChild(this.canvas);
	  else this.element.appendChild(this.canvas);
	}

	alignCanvasDimensionWithWindow(): void {
	  if (this.ctx) {
	    this.ctx.canvas.width = window.innerWidth;
	    this.ctx.canvas.height = window.innerHeight;
	  }
	}
}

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
