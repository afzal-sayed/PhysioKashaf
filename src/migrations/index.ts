import * as migration_20261224_073636_initial from './20261224_073636_initial';

export const migrations = [
  {
    up: migration_20261224_073636_initial.up,
    down: migration_20261224_073636_initial.down,
    name: '20261224_073636_initial'
  },
];
