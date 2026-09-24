# Storage

`StorageService` abstraction (`server/src/services/storage/`) with
`LocalStorageService` (dev, writes under `LOCAL_STORAGE_PATH`) and
`S3StorageService` (prod, reads AWS credentials only from environment
variables — never exposed to the frontend). Selected via `STORAGE_BACKEND`.

Suggested key layout:
```
users/{user_id}/verification/...   (private — never publicly exposed)
listings/{listing_id}/image-N.jpg
```
