import Position from '../properties/position';

abstract class Entity {
		private _position = new Position();

		constructor() { }

		public get position(): Position { return this._position; }
}
