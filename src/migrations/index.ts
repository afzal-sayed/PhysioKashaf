import * as migration_20261224_073636_initial from './20261224_073636_initial';
import * as migration_20270101_161247_notice_and_fees from './20270101_161247_notice_and_fees';

export const migrations = [
  {
    up: migration_20261224_073636_initial.up,
    down: migration_20261224_073636_initial.down,
    name: '20261224_073636_initial',
  },
  {
    up: migration_20270101_161247_notice_and_fees.up,
    down: migration_20270101_161247_notice_and_fees.down,
    name: '20270101_161247_notice_and_fees'
  },
];
