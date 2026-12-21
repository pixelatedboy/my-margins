import type { RecordEntry, Segment } from './types';
import { latestValue } from './types';

export function appendRecord(records: RecordEntry[], key: string, value: string, deleted = false) {
  const nextId = records.reduce((m, r) => Math.max(m, r.id), 0) + 1;
  return [...records, { id: nextId, key, value, deleted }];
}

export function searchRecords(records: RecordEntry[], key: string) {
  const steps: number[] = [];
  for (let i = records.length - 1; i >= 0; i--) {
    steps.push(i);
    if (records[i].key === key) {
      return { found: !records[i].deleted, value: records[i].value, steps };
    }
  }
  return { found: false, value: undefined, steps };
}

export function compactRecords(records: RecordEntry[]) {
  const latest = new Map<string, RecordEntry>();
  for (const record of records) latest.set(record.key, record);
  return [...latest.values()].filter((r) => !r.deleted).sort((a, b) => a.key.localeCompare(b.key));
}

export function buildIndex(records: RecordEntry[]) {
  const index = new Map<string, number>();
  records.forEach((record, offset) => index.set(record.key, offset));
  return [...index.entries()].map(([key, offset]) => ({ key, offset }));
}

export function sparseIndex(records: RecordEntry[], stride = 3) {
  const sorted = compactRecords(records);
  return sorted.filter((_, i) => i % stride === 0).map((record, i) => ({
    key: record.key,
    offset: i * stride,
  }));
}

export function makeSegments(records: RecordEntry[], capacity: number): Segment[] {
  const segments: Segment[] = [];
  for (let i = 0; i < records.length; i += capacity) {
    segments.push({ id: segments.length + 1, records: records.slice(i, i + capacity), sealed: i + capacity < records.length });
  }
  return segments;
}

export function getLatest(records: RecordEntry[], key: string) {
  return latestValue(records, key);
}
