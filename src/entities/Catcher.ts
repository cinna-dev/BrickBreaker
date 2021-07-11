import Position from '../properties/position';
import { CatcherInterface, PositionInterface } from '../types/types';

class Catcher implements CatcherInterface {
	position: PositionInterface = new Position();
}

export default Catcher;
