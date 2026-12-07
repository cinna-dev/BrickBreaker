class Vector {
	public x: number ;

	public y: number ;

	constructor(x = 0, y = 0) {
	  this.x = x;
	  this.y = y;
	}

	public equal(vector: Vector): boolean {
	  return vector.x === this.x && vector.y === this.y;
	}

	public setVector(x: number, y: number): void {
	  this.x = x;
	  this.y = y;
	}

	public distance(x: number, y: number): number[] {
	  return [Math.abs(this.x - x), Math.abs(this.y - y)];
	}
}

export default Vector;
