#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://sandiego.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/sandiego-events/archive/events-archive.json',
});
