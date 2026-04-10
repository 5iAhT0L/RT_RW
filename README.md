# RT/RW Information System

Sistem Informasi RT/RW untuk mengelola iuran dan fitur pendukung lainnya.

## Technology Stack

- **Frontend**: Next.js + React
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (Neon)
- **Authentication**: JWT
- **File Storage**: Vercel Blob / Cloud Storage

## Prerequisites

- Node.js 16+ & npm/yarn
- PostgreSQL database (Neon recommended)
- Environment variables configured

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

#### Option A: Using Neon (Recommended)

1. Go to https://neon.tech and create a free account
2. Create a new PostgreSQL database
3. Copy the connection string

#### Option B: Local PostgreSQL

```bash
# Install PostgreSQL if not already installed
# Create database
createdb rtrw_db

# Get connection string (local):
# postgresql://user:password@localhost:5432/rtrw_db
```

### 3. Create Database Schema

1. Copy the connection string to `.env.local`
2. Run the schema from `database_schema.sql`:

```bash
psql -U postgres -d rtrw_db -f database_schema.sql
```

Or use your favorite PostgreSQL client (pgAdmin, DBeaver, etc.)

### 4. Configure Environment Variables

Create `.env.local` file (copy from `.env.example`):

```
DATABASE_URL=postgresql://user:password@host:5432/rtrw_db
JWT_SECRET=your_very_secret_key_here
JWT_EXPIRY=7d
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

### 5. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
├── pages/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login.js
│   │   │   ├── register.js
│   │   │   └── me.js
│   │   ├── iuran/
│   │   │   ├── jenis.js
│   │   │   └── tagihan.js
│   │   ├── pembayaran/
│   │   │   ├── index.js
│   │   │   └── [id].js
│   │   └── reports/
│   │       └── iuran.js
│   ├── dashboard.js
│   ├── login.js
│   ├── register.js
│   └── index.js
├── lib/
│   ├── db.js          # Database connection
│   ├── jwt.js         # JWT utilities
│   ├── password.js    # Password hashing
│   └── middleware.js  # Auth middleware
├── database_schema.sql
├── package.json
├── next.config.js
└── tsconfig.json
```

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user info

### Jenis Iuran (Admin only)

- `GET /api/iuran/jenis` - List all iuran types
- `POST /api/iuran/jenis` - Create new iuran type
- `PUT /api/iuran/jenis/[id]` - Update iuran type
- `DELETE /api/iuran/jenis/[id]` - Delete iuran type

### Tagihan (Invoice)

- `GET /api/iuran/tagihan` - Get tagihan list (filtered by role)
- `POST /api/iuran/tagihan` - Generate tagihan (admin only)

### Pembayaran (Payment)

- `GET /api/pembayaran` - Get payment list (filtered by role)
- `POST /api/pembayaran` - Submit payment (user)
- `PUT /api/pembayaran/[id]` - Verify payment (admin)

### Reports (Admin only)

- `GET /api/reports/iuran` - Get iuran report

### Residents (Admin only)

- `GET /api/residents` - List all residents
- `POST /api/residents` - Add new resident

## Default Test Users

After running schema, you can create test users:

```sql
-- Admin User
INSERT INTO users (username, password_hash, role, name)
VALUES ('admin', '$2a$10$...', 'admin', 'Admin User');

-- Regular User
INSERT INTO users (username, password_hash, role, name, rumah_id)
VALUES ('user1', '$2a$10$...', 'user', 'User One', 'uuid-rumah');
```

Password hashes are created using bcryptjs during registration.

## Development Notes

### Adding New API Endpoints

1. Create route file in `pages/api/[route]/`
2. Authenticate user with `authenticateToken(req)`
3. Check authorization with role checks
4. Use pool.query() for database operations
5. Return JSON responses with appropriate status codes

### Database Queries

Use `pool.query()` from `lib/db.js`:

```javascript
const result = await pool.query("SELECT * FROM rumah WHERE id = $1", [id]);
```

### Password Hashing

Use utilities from `lib/password.js`:

```javascript
import { hashPassword, comparePassword } from "@/lib/password";

const hash = await hashPassword(password);
const isValid = await comparePassword(password, hash);
```

### JWT Tokens

Use utilities from `lib/jwt.js`:

```javascript
import { generateToken, verifyToken } from "@/lib/jwt";

const token = generateToken({
  id: user.id,
  username: user.username,
  role: user.role,
});
const decoded = verifyToken(token);
```

## Next Steps (Post-MVP)

- [ ] Payment gateway integration (Midtrans, Stripe, etc.)
- [ ] SMS/Email notifications
- [ ] File upload handling (Vercel Blob)
- [ ] Announcement feature
- [ ] Kas (Finance) management
- [ ] Activity & RSVP management
- [ ] Service request feature
- [ ] Voting/Musyawarah digital
- [ ] Mobile-responsive improvements
- [ ] Admin dashboard enhancements
- [ ] Pembina monitoring dashboard
- [ ] Advanced reporting

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED
```

- Check DATABASE_URL is correct
- Verify Neon credentials or local PostgreSQL is running
- Ensure database exists and user has permissions

### JWT Token Invalid

```
Error: Invalid or expired token
```

- Check JWT_SECRET matches between login and API calls
- Verify token hasn't expired (default 7 days)
- Clear browser localStorage and re-login

### NEXTAUTH_URL Missing

- Set `NEXTAUTH_URL=http://localhost:3000` in `.env.local`

## Support

For issues or questions, refer to the PRD document: `PRD_RT_RW_System.md`

## License

Bakwan Studio - Programming Club
