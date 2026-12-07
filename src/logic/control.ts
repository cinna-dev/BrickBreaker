import Game from './game';

enum Code {
  ARROW_LEFT = 'arrowLeft',
  ARROW_RIGHT = 'arrowRight',
  D= 'keyD',
  A= 'keyA',
  PAUSE= 'Pause',
}

// const CODE = {
//   ARROW_LEFT: 'arrowLeft',
//   ARROW_RIGHT: 'arrowRight',
//   D: 'keyD',
//   A: 'keyA',
//   PAUSE: 'Pause',
// };

const KEY_DOWN = 'keydown';
const KEY_UP = 'keyup';

class Control {
	private static rightKey: boolean;

	private static leftKey: boolean;

	public static get isKeyRight(): boolean {
	  return this.rightKey;
	}

	private static set isKeyRight(isKeyRight: boolean) {
	  this.rightKey = isKeyRight;
	}

	public static get isKeyLeft(): boolean {
	  return this.leftKey;
	}

	private static set isKeyLeft(isLeftKey: boolean) {
	  this.leftKey = isLeftKey;
	}

	/* EventListener */
	public static init(): void {
	  document.addEventListener(KEY_DOWN, this.handleKeyPress, false);
	  document.addEventListener(KEY_UP, this.handleKeyPress, false);
	}

	public static destroy(): void {
	  document.removeEventListener(KEY_DOWN, this.handleKeyPress, false);
	  document.removeEventListener(KEY_UP, this.handleKeyPress, false);
	}

	private static handleKeyPress(event: KeyboardEvent): void {
	  this.rightKey = this.rightPressed(event);
	  this.leftKey = this.leftPressed(event);
	  this.pausePressed(event);
	}

	/**
	 * About e.keyCode, e.code, e.key etc...
	 * @see {@link https://www.mediaevent.de/javascript/Extras-Javascript-Keycodes.html}
	 */

	private static rightPressed(event: KeyboardEvent): boolean {
	  return event.code === Code.D || event.code === Code.ARROW_RIGHT;
	}

	private static leftPressed(event: KeyboardEvent): boolean {
	  return event.code === Code.A || event.code === Code.ARROW_LEFT;
	}

	static pausePressed(event: KeyboardEvent): void {
	  if (event.code === Code.PAUSE || !Game.paused) return;
	  Game.togglePause();
	}

  /**
	 * @todo implement Pause UI
	 */
  /*
	  if (e.code === 'Pause') {
	    Game.isPaused = true;
	    document.getElementById('container').innerHTML = `
			<div id="pauseContainer" class="mx-auto my-auto">
				<h1 id="pausedGame"> Game Paused</h1>
			</div>`;
	  } else {
	    Game.isPaused = false;
	    document.getElementById('pauseContainer').remove();
	  }
	*/
}

export default Control;
