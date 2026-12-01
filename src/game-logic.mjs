export const DEFAULT_CONFIG = Object.freeze({
  playWidth: 480,
  playHeight: 640,
  floorY: 600,
  ghostStartX: 90,
  ghostStartY: 250,
  ghostWidth: 36,
  ghostHeight: 36,
  gravity: 1000,
  flapVelocity: -360,
  pipeWidth: 64,
  pipeSpeed: 120,
  pipeStartX: 520,
  gapTop: 220,
  gapBottom: 410,
});

export function createInitialState(config = DEFAULT_CONFIG) {
  return {
    phase: 'ready',
    score: 0,
    ghost: {
      x: config.ghostStartX,
      y: config.ghostStartY,
      verticalVelocity: 0,
      width: config.ghostWidth,
      height: config.ghostHeight,
    },
    pipes: {
      x: config.pipeStartX,
      width: config.pipeWidth,
      gapTop: config.gapTop,
      gapBottom: config.gapBottom,
      scored: false,
    },
    config: { ...config },
  };
}

export function flap(state) {
  if (state.phase !== 'active') return state;

  return {
    ...state,
    ghost: { ...state.ghost, verticalVelocity: state.config.flapVelocity },
  };
}

export function applyAction(state, action) {
  if (action !== 'flap') return state;
  if (state.phase === 'ready' || state.phase === 'game-over') {
    const freshState = createInitialState(state.config);
    return { ...freshState, phase: 'active' };
  }
  return flap(state);
}

export function advanceStep(state, dt) {
  if (state.phase !== 'active') return state;

  const config = state.config;
  const ghost = {
    ...state.ghost,
    verticalVelocity: state.ghost.verticalVelocity + config.gravity * dt,
  };
  ghost.y += ghost.verticalVelocity * dt;

  const pipes = {
    ...state.pipes,
    x: state.pipes.x - config.pipeSpeed * dt,
  };

  const nextState = { ...state, ghost, pipes };
  if (hasCollision(nextState)) {
    return { ...nextState, phase: 'game-over' };
  }

  let score = state.score;
  if (!pipes.scored && pipes.x + pipes.width < ghost.x) {
    pipes.scored = true;
    score += 1;
  }

  if (pipes.x + pipes.width < 0) {
    pipes.x = config.playWidth + 40;
    pipes.scored = false;
  }

  return { ...nextState, pipes, score };
}

export function hasCollision(state) {
  const ghost = state.ghost;
  const pipes = state.pipes;
  const config = state.config;

  if (ghost.y <= 0 || ghost.y + ghost.height >= config.floorY) return true;

  const overlapsHorizontally =
    ghost.x + ghost.width >= pipes.x && ghost.x <= pipes.x + pipes.width;
  if (!overlapsHorizontally) return false;

  return ghost.y <= pipes.gapTop || ghost.y + ghost.height >= pipes.gapBottom;
}