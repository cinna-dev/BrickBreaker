class Audio {
	public static readonly _music: Audio = new Audio('./music/Power_Plant.mp3');

	public static get music(): Audio {
	  return this._music;
	}

	public static playMusic(): void {
	  if (this.music === true) this.music.play();
	}

	public static stopMusic(): void {
	  if (this.music === true) this.music.pause();
	}
}

export default Audio;
