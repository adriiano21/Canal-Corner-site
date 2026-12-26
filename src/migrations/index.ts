import * as migration_20260928_082604_initial from './20260928_082604_initial';
import * as migration_20260928_151841_content_model from './20260928_151841_content_model';
import * as migration_20261004_165222_site_facts from './20261004_165222_site_facts';
import * as migration_20261004_173034_latest_end from './20261004_173034_latest_end';
import * as migration_20261004_205526_booking_request_id from './20261004_205526_booking_request_id';
import * as migration_20261004_222941_members_area from './20261004_222941_members_area';
import * as migration_20261203_095011_remove_example from './20261203_095011_remove_example';
import * as migration_20261204_165252_pitch_format from './20261204_165252_pitch_format';
import * as migration_20261204_172049_facilities from './20261204_172049_facilities';
import * as migration_20261204_175415_pitch_facilities from './20261204_175415_pitch_facilities';
import * as migration_20261204_191616_group_size from './20261204_191616_group_size';
import * as migration_20261226_200817 from './20261226_200817';

export const migrations = [
  {
    up: migration_20260928_082604_initial.up,
    down: migration_20260928_082604_initial.down,
    name: '20260928_082604_initial',
  },
  {
    up: migration_20260928_151841_content_model.up,
    down: migration_20260928_151841_content_model.down,
    name: '20260928_151841_content_model',
  },
  {
    up: migration_20261004_165222_site_facts.up,
    down: migration_20261004_165222_site_facts.down,
    name: '20261004_165222_site_facts',
  },
  {
    up: migration_20261004_173034_latest_end.up,
    down: migration_20261004_173034_latest_end.down,
    name: '20261004_173034_latest_end',
  },
  {
    up: migration_20261004_205526_booking_request_id.up,
    down: migration_20261004_205526_booking_request_id.down,
    name: '20261004_205526_booking_request_id',
  },
  {
    up: migration_20261004_222941_members_area.up,
    down: migration_20261004_222941_members_area.down,
    name: '20261004_222941_members_area',
  },
  {
    up: migration_20261203_095011_remove_example.up,
    down: migration_20261203_095011_remove_example.down,
    name: '20261203_095011_remove_example',
  },
  {
    up: migration_20261204_165252_pitch_format.up,
    down: migration_20261204_165252_pitch_format.down,
    name: '20261204_165252_pitch_format',
  },
  {
    up: migration_20261204_172049_facilities.up,
    down: migration_20261204_172049_facilities.down,
    name: '20261204_172049_facilities',
  },
  {
    up: migration_20261204_175415_pitch_facilities.up,
    down: migration_20261204_175415_pitch_facilities.down,
    name: '20261204_175415_pitch_facilities',
  },
  {
    up: migration_20261204_191616_group_size.up,
    down: migration_20261204_191616_group_size.down,
    name: '20261204_191616_group_size',
  },
  {
    up: migration_20261226_200817.up,
    down: migration_20261226_200817.down,
    name: '20261226_200817'
  },
];
