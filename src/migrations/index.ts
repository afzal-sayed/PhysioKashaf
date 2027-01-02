import * as migration_20261224_073636_initial from './20261224_073636_initial';
import * as migration_20270101_161247_notice_and_fees from './20270101_161247_notice_and_fees';
import * as migration_20270102_070035_reviews_categories_visits from './20270102_070035_reviews_categories_visits';
import * as migration_20270102_071402_pages_menu_social from './20270102_071402_pages_menu_social';
import * as migration_20270102_075637_review_form_social_posts from './20270102_075637_review_form_social_posts';

export const migrations = [
  {
    up: migration_20261224_073636_initial.up,
    down: migration_20261224_073636_initial.down,
    name: '20261224_073636_initial',
  },
  {
    up: migration_20270101_161247_notice_and_fees.up,
    down: migration_20270101_161247_notice_and_fees.down,
    name: '20270101_161247_notice_and_fees',
  },
  {
    up: migration_20270102_070035_reviews_categories_visits.up,
    down: migration_20270102_070035_reviews_categories_visits.down,
    name: '20270102_070035_reviews_categories_visits',
  },
  {
    up: migration_20270102_071402_pages_menu_social.up,
    down: migration_20270102_071402_pages_menu_social.down,
    name: '20270102_071402_pages_menu_social',
  },
  {
    up: migration_20270102_075637_review_form_social_posts.up,
    down: migration_20270102_075637_review_form_social_posts.down,
    name: '20270102_075637_review_form_social_posts'
  },
];
