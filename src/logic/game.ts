import Scene from './scene';

class Game {
	public static paused = false;

	public static running = false;

	// public scene = Scene;

	// constructor() {
	//   this.scene = new Scene();
	// }

	public static get isPaused(): boolean {
	  return this.paused;
	}

	public static set isPaused(isPaused: boolean) {
	  this.paused = isPaused;
	}

	public static get isRunning(): boolean {
	  return this.running;
	}

	public static set isRunning(isRunning: boolean) {
	  this.running = isRunning;
	}

	public static pause():void {
	  this.paused = true;
	}

	public static unPause():void {
	  this.paused = false;
	}

	public static togglePause():void {
	  this.isPaused = !this.isPaused;
	}
}

export default Game;
