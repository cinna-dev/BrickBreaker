import type { SettingsInterface } from '../types/types';

class Settings implements SettingsInterface {
    shadows= true;

    shadowsCatcher = true;

    shading = true;

    fog = true;

    fps = 60;

    music = true;

    lensFlare = true;

    slowMo = false;

		paused = false;
}

export default Settings;
