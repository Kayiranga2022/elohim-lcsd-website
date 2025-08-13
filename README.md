# ELOHIM-LCSD NGO Website

A professional full-stack website for ELOHIM-LCSD (Excellence in Leading, Organizing with Humanity, Integrity, and Mandate to Link up Communities for Sustainable Development).

## Project Structure

\`\`\`
root/
├── api/                    # PHP Backend
│   ├── server.php         # Main server file
│   ├── models/            # Database models
│   ├── controllers/       # API controllers
│   └── database.sql       # Database schema
├── app/                   # React Frontend (End Users)
│   ├── page.tsx          # Homepage
│   └── admin/            # Admin pages
│       └── page.tsx      # Admin login
└── components/
    └── management/        # Shared components
        ├── Header.tsx
        └── Footer.tsx
\`\`\`

## Technology Stack

- **Frontend**: React + TypeScript + Next.js
- **Backend**: PHP with custom MVC structure
- **Database**: MySQL
- **Styling**: Tailwind CSS + shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- PHP 7.4+
- MySQL 5.7+

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd elohim-lcsd-website
   \`\`\`

2. **Install frontend dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Setup Database**
   - Create a MySQL database named `elohim_lcsd`
   - Import the schema: `mysql -u root -p elohim_lcsd < api/database.sql`
   - Update database credentials in `api/models/Database.php`

4. **Start the PHP backend**
   \`\`\`bash
   php -S localhost:8080 -t api api/server.php
   \`\`\`

5. **Start the React frontend**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Admin Panel: http://localhost:3000/admin

### Default Admin Credentials

- **Username**: admin
- **Password**: admin123

## Features

### Public Website
- ✅ Modern, responsive homepage with hero section
- ✅ Mission, vision, and organizational information
- ✅ Featured projects showcase
- ✅ Upcoming events display
- ✅ Impact counters and statistics
- ✅ Professional header and footer
- ✅ Mobile-first responsive design

### Admin Panel
- ✅ Secure authentication system
- ✅ Dashboard with quick stats
- ✅ Projects management (CRUD)
- ✅ Events management
- ✅ News/Blog management
- ✅ Contact form submissions
- ✅ User management

### API Endpoints

#### Authentication
- `POST /auth/login` - Admin login
- `POST /auth/logout` - Admin logout

#### Projects
- `GET /projects` - Get all projects
- `GET /projects/{id}` - Get project by ID
- `POST /projects` - Create new project
- `PUT /projects/{id}` - Update project
- `DELETE /projects/{id}` - Delete project

#### Events
- `GET /events` - Get all events
- `POST /events` - Create new event

#### News
- `GET /news` - Get all news articles
- `POST /news` - Create new article

#### Contact
- `POST /contact` - Submit contact form

## Database Schema

The application uses the following main tables:

- **users** - Admin users and roles
- **projects** - Organization projects and programs
- **events** - Upcoming and past events
- **news** - News articles and blog posts
- **contact_messages** - Contact form submissions
- **volunteers** - Volunteer applications

## Core Values

ELOHIM-LCSD operates based on six core values that form the acronym:

- **E**xcellence
- **L**eadership
- **O**rganization
- **H**umanity
- **I**ntegrity
- **M**andate (Quality Delivery)

## Key Working Sectors

- Inclusive and sustainable development
- Health and social protection for vulnerable groups
- Gender equality and human rights
- Environmental protection and climate action
- Community empowerment and capacity building

## Deployment

### Production Setup

1. **Frontend Deployment**
   - Build the Next.js application: `npm run build`
   - Deploy to Vercel, Netlify, or similar platform

2. **Backend Deployment**
   - Upload PHP files to web server
   - Configure Apache/Nginx to serve the API
   - Update database connection settings
   - Ensure proper file permissions

3. **Database Setup**
   - Create production database
   - Import schema and initial data
   - Configure database user permissions

### Environment Variables

Create appropriate environment files for:
- Database connection settings
- API endpoints
- Security keys
- Email configuration (for contact forms)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For technical support or questions about the ELOHIM-LCSD website:

- **Email**: elohim.lcsd@gmail.com
- **Phone**: +250 788305448 / +250 788643931
- **Address**: 5 KK 31 Ave. 726 St., Kigali, Rwanda

## License

This project is proprietary software developed for ELOHIM-LCSD organization.

---

**Registration**: N°742/RGB/NGO/LP/04/2021  
**Website**: www.elohim-lcsd.org  
**Motto**: "Towards more inclusive and sustainable communities"
