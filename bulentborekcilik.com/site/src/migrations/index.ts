import * as migration_20261020_145923_initial from './20261020_145923_initial';
import * as migration_20261020_172931_media_poster from './20261020_172931_media_poster';

export const migrations = [
  {
    up: migration_20261020_145923_initial.up,
    down: migration_20261020_145923_initial.down,
    name: '20261020_145923_initial',
  },
  {
    up: migration_20261020_172931_media_poster.up,
    down: migration_20261020_172931_media_poster.down,
    name: '20261020_172931_media_poster'
  },
];
