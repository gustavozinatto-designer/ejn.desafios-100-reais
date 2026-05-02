# Security Specification - Desafio dos 100

## Data Invariants
1. A **User** document must match the authenticated user's ID.
2. A **Profile** must be created for every user, linked by `userId`.
3. A **Transaction** must always have an `amount` > 0 and belong to the `request.auth.uid`.
4. The `totalBalance` in a user's **Profile** must always be $100 + \sum(\text{Transaction amounts})$. (Since we can't do this aggregation natively in rules easily, we'll enforce that the `totalBalance` is updated alongside a transaction entry if possible, or at least that only the owner can update their own balance).

## The Dirty Dozen Payloads (Rejection Targets)
1. Creating a User document for a different UID.
2. Modifying another explorer's `totalBalance`.
3. Creating a transaction with a negative `amount`.
4. Creating a transaction for a different UID.
5. Deleting a transaction (transactions are immutable).
6. Updating a transaction's `amount` after creation.
7. Injecting a 2MB string into the `bio` field.
8. Setting `totalBalance` to a massive number without a corresponding transaction.
9. Reading a user's private data without being that user.
10. Creating a profile with a fake `userId`.
11. Updating `createdAt` timestamp.
12. Creating a transaction with an invalid category enum.

## Rules Draft Strategy
1. **Master Gate**: All reads/writes require authentication.
2. **Identity Integrity**: `resource.id == request.auth.uid` for users and profiles.
3. **Transaction Immutability**: `allow create` but not `update` or `delete` for transactions.
4. **Validation Helpers**: `isValidUser`, `isValidProfile`, `isValidTransaction`.
