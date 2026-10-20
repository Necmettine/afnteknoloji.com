import * as migration_20261020_145923_initial from './20261020_145923_initial';

export const migrations = [
  {
    up: migration_20261020_145923_initial.up,
    down: migration_20261020_145923_initial.down,
    name: '20261020_145923_initial'
  },
];
