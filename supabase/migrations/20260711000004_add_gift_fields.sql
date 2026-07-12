-- Add category and description fields to gifts table
alter table gifts
  add column category text not null default 'todos',
  add column description text;

-- Add price field for the gift
alter table gifts
  add column price numeric(10, 2);

-- Create index for category queries
create index if not exists gifts_category_idx on gifts(category);
