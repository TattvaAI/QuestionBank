-- Policies for Storage Bucket 'vault_files'

-- Allow public read access (so files can be downloaded)
create policy "Public Access" 
on storage.objects for select 
using ( bucket_id = 'vault_files' );

-- Allow public upload access
create policy "Public Upload" 
on storage.objects for insert 
with check ( bucket_id = 'vault_files' );
