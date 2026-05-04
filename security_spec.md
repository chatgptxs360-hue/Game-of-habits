# Security Specification: L'Isola dell'Evoluzione

## 1. Data Invariants
- A `Habit` MUST belong to a valid `User` (the `userId` field must match the creator).
- `User` profile data (PII or progress) can only be modified by the owner.
- `lastCompleted` and `streak` on a `Habit` should be consistent with the actual activity.
- Users cannot modify other users' base stats or resources.
- `WorldBoss` is a global resource; users can only increment `currentValue`, not decrease it or modify other fields.

## 2. The "Dirty Dozen" Payloads (Denial Tests)

1. **Identity Spoofing**: Create a `User` document with `uid` A but `displayName` set to another user's name or attempt to write to `users/B` as user `A`.
2. **Resource Poisoning**: Send a 2MB string as habit `name`.
3. **Privilege Escalation**: Attempt to set `lumines` (in-app currency) to `9999999` in a `create` operation.
4. **Relationship Orphan**: Create a `Habit` without providing a `userId` or providing a `userId` that doesn't exist.
5. **State Shortcut**: Update a habit `streak` from `1` to `100` in a single write.
6. **Time Spoofing**: Setting `lastCompleted` to a future date or a hardcoded past date instead of `serverTimestamp()`.
7. **Public Leak**: Attempt to read the entire `users` collection as an unauthenticated user.
8. **Shadow Field Injection**: Adding an `isAdmin: true` field to the `User` object.
9. **Global State Hijack**: Trying to reset the `WorldBoss` `targetValue`.
10. **Activity Feed Spam**: Creating 1000 `ActivityLog` entries per second (requires rate limiting usually, but rules can check for valid structure).
11. **Negative Resources**: Setting `shields` to `-10`.
12. **ID Poisoning**: Using a 10KB string as a document ID for a habit.

## 3. Test Runner (Mock Tests)
(See `firestore.rules.test.ts` implementation for specific test cases).
