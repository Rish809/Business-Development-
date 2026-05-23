# ManufactCRM — Backend API
## MERN Stack · BDA Team Module · Internship Assessment

---

## Quick Start

```bash
# 1. Go to server folder
cd server

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env .env.local
# Edit .env — set your MONGO_URI and JWT_SECRET

# 4. Start MongoDB (local)
mongod

# 5. Seed sample data (optional)
npm run seed

# 6. Start server
npm run dev      # development (nodemon)
npm start        # production
```

Server runs at: `http://localhost:5000`

---

## Environment Variables

| Variable     | Description                        | Default                              |
|--------------|------------------------------------|--------------------------------------|
| PORT         | Server port                        | 5000                                 |
| MONGO_URI    | MongoDB connection string          | mongodb://localhost:27017/manufact-crm |
| JWT_SECRET   | Secret for signing JWTs            | (change this!)                       |
| JWT_EXPIRE   | Token expiry duration              | 7d                                   |
| CLIENT_URL   | Frontend URL for CORS              | http://localhost:3000                |

---

## API Endpoints

### Auth
| Method | Endpoint                    | Access  | Description           |
|--------|-----------------------------|---------|-----------------------|
| POST   | /api/auth/register          | Public  | Register user         |
| POST   | /api/auth/login             | Public  | Login, get JWT        |
| GET    | /api/auth/me                | Private | Get current user      |
| PUT    | /api/auth/update-password   | Private | Change password       |

### Leads
| Method | Endpoint                  | Access           | Description              |
|--------|---------------------------|------------------|--------------------------|
| GET    | /api/leads                | Private          | Get all leads (filtered) |
| POST   | /api/leads                | Private          | Create lead              |
| GET    | /api/leads/:id            | Private          | Get single lead          |
| PUT    | /api/leads/:id            | Private          | Update lead              |
| DELETE | /api/leads/:id            | Admin/Manager    | Delete lead              |
| PATCH  | /api/leads/:id/status     | Private          | Update lead stage        |

**Query params for GET /api/leads:**
`?status=qualified&temperature=hot&source=referral&search=tata&page=1&limit=20&sort=-createdAt`

### Deals
| Method | Endpoint        | Access  | Description       |
|--------|-----------------|---------|-------------------|
| GET    | /api/deals      | Private | Get all deals     |
| POST   | /api/deals      | Private | Create deal       |
| GET    | /api/deals/:id  | Private | Get single deal   |

### Communications
| Method | Endpoint                   | Access  | Description           |
|--------|----------------------------|---------|-----------------------|
| GET    | /api/communications        | Private | Get logs (filterable) |
| POST   | /api/communications        | Private | Log new communication |
| DELETE | /api/communications/:id    | Private | Delete log            |

### Team
| Method | Endpoint                | Access         | Description          |
|--------|-------------------------|----------------|----------------------|
| GET    | /api/team               | Admin/Manager  | Get all members      |
| GET    | /api/team/performance   | Admin/Manager  | Monthly performance  |
| GET    | /api/team/:id           | Private        | Get member profile   |
| PUT    | /api/team/:id           | Admin          | Update member        |

### Analytics
| Method | Endpoint                        | Access  | Description          |
|--------|---------------------------------|---------|----------------------|
| GET    | /api/analytics/dashboard        | Private | Dashboard metrics    |
| GET    | /api/analytics/pipeline-funnel  | Private | Sales funnel data    |

---

## Folder Structure

```
server/
├── controllers/
│   ├── authController.js
│   ├── leadController.js
│   ├── dealController.js
│   ├── communicationController.js
│   ├── teamController.js
│   └── analyticsController.js
├── middleware/
│   └── auth.js            # JWT protect + role-based access
├── models/
│   ├── User.js
│   ├── Lead.js
│   ├── Deal.js
│   └── Communication.js
├── routes/
│   ├── auth.js
│   ├── leads.js
│   ├── deals.js
│   ├── communications.js
│   ├── team.js
│   └── analytics.js
├── utils/
│   └── seeder.js          # Sample data seeder
├── index.js               # Entry point
├── .env                   # Environment config
└── package.json
```

---

## Roles & Permissions

| Role           | Leads         | Deals    | Team View | Analytics |
|----------------|---------------|----------|-----------|-----------|
| admin          | All           | All      | Full      | Full      |
| manager        | All           | All      | Full      | Full      |
| bda_senior     | Own + others  | Own      | Own       | Own       |
| bda_associate  | Own only      | Own      | Own       | Own       |

---

## Tech Stack

- **Runtime**: Node.js v18+
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose ODM
- **Auth**: JWT (jsonwebtoken) + bcryptjs
- **Security**: helmet, cors
- **Logging**: morgan

---

*Built for ManufactCRM Internship Assessment — MERN Stack BDA Module*
