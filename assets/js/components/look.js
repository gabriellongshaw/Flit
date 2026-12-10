import { profile } from '../core/profile.js';
import { resolveLook } from '../core/cosmetics.js';
import { createScene, drawBirdTo } from './preview.js';

export const currentLook = () => resolveLook(profile.state.equipped);

export const createLookScene = (equipped, dark) => createScene(resolveLook(equipped).world, dark);

export const drawLookTo = (canvas, palette, equipped, scene) => drawBirdTo(canvas, palette, resolveLook(equipped), { scene });