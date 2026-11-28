import * as migration_20261127_200345_initial from './20261127_200345_initial';
import * as migration_20261127_200400_existing_project from './20261127_200400_existing_project';
import * as migration_20261127_200500_existing_article from './20261127_200500_existing_article';
import * as migration_20261127_222208_newsletter from './20261127_222208_newsletter';
import * as migration_20261128_055515_blog_sections from './20261128_055515_blog_sections';
import * as migration_20261128_193910_fizzhall_case_study from './20261128_193910_fizzhall_case_study';

export const migrations = [
  {
    up: migration_20261127_200345_initial.up,
    down: migration_20261127_200345_initial.down,
    name: '20261127_200345_initial',
  },
  {
    up: migration_20261127_200400_existing_project.up,
    down: migration_20261127_200400_existing_project.down,
    name: '20261127_200400_existing_project',
  },
  {
    up: migration_20261127_200500_existing_article.up,
    down: migration_20261127_200500_existing_article.down,
    name: '20261127_200500_existing_article',
  },
  {
    up: migration_20261127_222208_newsletter.up,
    down: migration_20261127_222208_newsletter.down,
    name: '20261127_222208_newsletter',
  },
  {
    up: migration_20261128_055515_blog_sections.up,
    down: migration_20261128_055515_blog_sections.down,
    name: '20261128_055515_blog_sections',
  },
  {
    up: migration_20261128_193910_fizzhall_case_study.up,
    down: migration_20261128_193910_fizzhall_case_study.down,
    name: '20261128_193910_fizzhall_case_study'
  },
];
