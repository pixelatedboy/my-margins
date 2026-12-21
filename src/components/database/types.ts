export type Locale = 'fa' | 'en';
export type RecordEntry = { key: string; value: string; id: number; deleted?: boolean };
export type Operation = 'set' | 'get' | 'delete';
export type Segment = { id: number; records: RecordEntry[]; sealed: boolean };

export const copyRecords = (records: RecordEntry[]) => records.map((r) => ({ ...r }));

export function latestValue(records: RecordEntry[], key: string) {
  for (let i = records.length - 1; i >= 0; i--) {
    if (records[i].key === key) return records[i].deleted ? undefined : records[i].value;
  }
  return undefined;
}

export const translations = {
  fa: {
    add: 'افزودن', update: 'به‌روزرسانی', get: 'جست‌وجو', delete: 'حذف',
    key: 'کلید', value: 'مقدار', run: 'اجرا', reset: 'بازنشانی',
    records: 'رکوردها', file: 'فایل', empty: 'هنوز رکوردی وجود ندارد',
    found: 'رکورد پیدا شد', missing: 'رکوردی با این کلید پیدا نشد',
    steps: 'مراحل', comparisons: 'بررسی‌ها', compact: 'فشرده‌سازی',
    before: 'قبل', after: 'بعد', index: 'شاخص', offset: 'آفست',
    memory: 'حافظه', disk: 'دیسک', flush: 'انتقال به دیسک',
    searchHint: 'کلیدی را وارد کن و جست‌وجو را اجرا کن.',
    appendOnly: 'فقط افزودن', tombstone: 'نشانگر حذف',
    live: 'فعال', deleted: 'حذف‌شده', segment: 'قطعه',
    noData: 'داده‌ای برای نمایش وجود ندارد',
  },
  en: {
    add: 'Add', update: 'Update', get: 'Search', delete: 'Delete',
    key: 'Key', value: 'Value', run: 'Run', reset: 'Reset',
    records: 'Records', file: 'File', empty: 'No records yet',
    found: 'Record found', missing: 'No record with this key',
    steps: 'Steps', comparisons: 'Comparisons', compact: 'Compact',
    before: 'Before', after: 'After', index: 'Index', offset: 'Offset',
    memory: 'Memory', disk: 'Disk', flush: 'Flush to disk',
    searchHint: 'Enter a key and run the lookup.',
    appendOnly: 'Append-only', tombstone: 'Tombstone',
    live: 'Live', deleted: 'Deleted', segment: 'Segment',
    noData: 'Nothing to display',
  },
} satisfies Record<Locale, Record<string, string>>;
