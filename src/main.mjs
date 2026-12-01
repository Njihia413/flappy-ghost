import {
  applyAction,
  advanceStep,
  createInitialState,
} from './game-logic.mjs';

const canvas = document.querySelector('#game');
const context = canvas.getContext('2d');
const scoreElement = document.querySelector('#score');
const instructionsElement = document.querySelector('#instructions');

let state = createInitialState();
let previousTime = 0;
let accumulator = 0;
const fixedStep = 1 / 60;
const heldKeys = new Set();
let mouseHeld = false;

function sendAction() {
  state = applyAction(state, 'flap');
  updateInterface();
}

function updateInterface() {
  scoreElement.textContent = `Score: ${state.score}`;

  if (state.phase === 'ready') {
    instructionsElement.textContent = 'Press Space or click to start';
  } else if (state.phase === 'game-over') {
    instructionsElement.textContent = `Final Score: ${state.score}. Press Space or click to restart`;
  } else {
    instructionsElement.textContent = 'Press Space or click to flap';
  }
}

function render() {
  const config = state.config;
  context.clearRect(0, 0, config.playWidth, config.playHeight);
  context.fillStyle = '#a9d8ed';
  context.fillRect(0, 0, config.playWidth, config.playHeight);

  context.fillStyle = '#3aa655';
  context.fillRect(state.pipes.x, 0, state.pipes.width, state.pipes.gapTop);
  context.fillRect(
    state.pipes.x,
    state.pipes.gapBottom,
    state.pipes.width,
    config.floorY - state.pipes.gapBottom,
  );

  context.fillStyle = '#263238';
  context.fillRect(0, config.floorY, config.playWidth, config.playHeight - config.floorY);

  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = '36px serif';
  context.fillText('👻', state.ghost.x + state.ghost.width / 2, state.ghost.y + state.ghost.height / 2);

  updateInterface();
}

window.addEventListener('keydown', (event) => {
  if (event.code !== 'Space') return;
  event.preventDefault();
  if (event.repeat || heldKeys.has(event.code)) return;
  heldKeys.add(event.code);
  sendAction();
});

window.addEventListener('keyup', (event) => {
  if (event.code === 'Space') heldKeys.delete(event.code);
});

canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  if (mouseHeld) return;
  mouseHeld = true;
  sendAction();
});

window.addEventListener('pointerup', () => {
  mouseHeld = false;
});

window.addEventListener('blur', () => {
  heldKeys.clear();
  mouseHeld = false;
});

function frame(timestamp) {
  if (!previousTime) previousTime = timestamp;
  const elapsed = Math.min((timestamp - previousTime) / 1000, 0.05);
  previousTime = timestamp;
  accumulator += elapsed;

  while (accumulator >= fixedStep) {
    state = advanceStep(state, fixedStep);
    accumulator -= fixedStep;
  }

  render();
  window.requestAnimationFrame(frame);
}

updateInterface();
render();
window.requestAnimationFrame(frame);
