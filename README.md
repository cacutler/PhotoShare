# PhotoShare

A simple photo sharing web application.

## Database Schema

**Users:**

- ID
- First Name
- Last Name
- Email
- Username
- Password
- List of photos
- List of albums

**Photos:**

- ID
- User ID
- Album ID
- File

**Albums:**

- ID
- User ID
- List of photos

### Prisma 7 schema

For Prisma 7, the conventional schema is
[`photo-share-backend/prisma/schema.prisma`](photo-share-backend/prisma/schema.prisma).
The database URL belongs in `prisma.config.ts`, rather than in the
`datasource` block. The models for the README design can be added as:

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "mysql"
}

model User {
  id        Int     @id @default(autoincrement())
  firstName String
  lastName  String
  email     String  @unique
  username  String  @unique
  password  String

  photos Photo[]
  albums Album[]
}

model Album {
  id     Int     @id @default(autoincrement())
  userId Int
  user   User    @relation(fields: [userId], references: [id])
  photos Photo[]
}

model Photo {
  id      Int    @id @default(autoincrement())
  userId  Int
  albumId Int
  file    String

  user  User  @relation(fields: [userId], references: [id])
  album Album @relation(fields: [albumId], references: [id])
}
```

This design assumes every photo belongs to an album and that `file` stores a
file path or URL. If photos may exist outside albums, use `albumId Int?` and
`album Album?`.

Prisma 7 commands for this schema include:

```bash
cd photo-share-backend
npx prisma format
npx prisma validate
npx prisma migrate dev --name init
npx prisma generate
```

The backend also contains a separate Prisma 8-style contract at
[`photo-share-backend/src/prisma/contract.prisma`](photo-share-backend/src/prisma/contract.prisma).
That is a different workflow and should not be combined casually with the
traditional `prisma/schema.prisma` models.