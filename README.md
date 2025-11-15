# Farmtech - Agricultural Value Addition System

A comprehensive web application for computerization of farmer data and tracking of agricultural schemes.

## Project Overview

Farmtech is designed to address the lack of technology in agricultural value addition by providing a platform for:
- Managing farmer profiles and their land holdings
- Tracking crop data and yields
- Managing government agricultural schemes
- Processing scheme applications
- Generating reports and analytics

## Technology Stack

### Backend
- **Django 4.2.7** - Python web framework
- **Django REST Framework 3.14.0** - RESTful API framework
- **SQLite** - Database (for development)
- **Django CORS Headers** - Cross-Origin Resource Sharing

### Frontend
- **React 18.2.0** - JavaScript UI library
- **React Router DOM 6.18.0** - Client-side routing
- **Axios 1.6.0** - HTTP client

## Project Structure

```
FarmTech/
├── backend/
│   ├── backend/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── api/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── FarmerList.js
│   │   │   ├── FarmerProfile.js
│   │   │   ├── FarmerForm.js
│   │   │   ├── SchemeList.js
│   │   │   ├── SchemeForm.js
│   │   │   ├── ApplicationEdit.js
│   │   │   ├── AdminDashboard.js
│   │   │   └── Login.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── api.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Database Models

### Farmer
- Farmer ID (UUID, Primary Key)
- First Name, Last Name
- Phone Number (Unique)
- Address
- Date Joined

### LandParcel
- Parcel ID
- Farmer (Foreign Key)
- Location (GPS Coordinates)
- Area in Hectares
- Soil Type

### Crop
- Land Parcel (Foreign Key)
- Crop Name
- Sowing Date
- Harvest Date
- Yield in Tonnes

### Scheme
- Scheme Name
- Description
- Eligibility Criteria
- Launch Date

### SchemeApplication
- Farmer (Foreign Key)
- Scheme (Foreign Key)
- Application Date
- Status (Pending/Approved/Rejected)
- Notes

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```powershell
cd backend
```

2. Create a virtual environment:
```powershell
python -m venv venv
```

3. Activate the virtual environment:
```powershell
.\venv\Scripts\Activate
```

4. Install dependencies:
```powershell
pip install -r requirements.txt
```

5. Run migrations:
```powershell
python manage.py makemigrations
python manage.py migrate
```

6. Create a superuser (for Django admin):
```powershell
python manage.py createsuperuser
```

7. Start the development server:
```powershell
python manage.py runserver
```

The backend API will be available at `http://localhost:8000/api/`

### Frontend Setup

1. Navigate to the frontend directory:
```powershell
cd frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Start the development server:
```powershell
npm start
```

The frontend will be available at `http://localhost:3000/`

## Authentication

### Login Credentials

**Admin Access:**
- Username: `admin`
- Password: `admin123`
- Full access to all features including admin panel

**Farmer Access:**
- Username: Any username
- Password: Any password
- Limited access to view-only features

For detailed authentication documentation, see [AUTHENTICATION.md](./AUTHENTICATION.md)

## Usage

1. **Login**: Navigate to http://localhost:3000/login
2. **Select User Type**: Choose between Farmer or Admin login
3. **Enter Credentials**: Use the demo credentials above
4. **Explore**: Based on your role, you'll see different features

### As Admin:
- Access Admin Dashboard
- Add/Edit farmers
- Create schemes
- Manage applications
- Full CRUD operations

### As Farmer:
- View dashboard
- Browse farmers and schemes
- View profile information
- Track applications (read-only)

## API Endpoints

### Farmers
- `GET /api/farmers/` - List all farmers
- `POST /api/farmers/` - Create new farmer
- `GET /api/farmers/{id}/` - Get farmer details
- `PUT /api/farmers/{id}/` - Update farmer
- `DELETE /api/farmers/{id}/` - Delete farmer
- `GET /api/farmers/statistics/` - Get farmer statistics

### Land Parcels
- `GET /api/land-parcels/` - List all land parcels
- `POST /api/land-parcels/` - Create new land parcel
- `GET /api/land-parcels/{id}/` - Get land parcel details
- `PUT /api/land-parcels/{id}/` - Update land parcel
- `DELETE /api/land-parcels/{id}/` - Delete land parcel

### Crops
- `GET /api/crops/` - List all crops
- `POST /api/crops/` - Create new crop record
- `GET /api/crops/{id}/` - Get crop details
- `PUT /api/crops/{id}/` - Update crop
- `DELETE /api/crops/{id}/` - Delete crop

### Schemes
- `GET /api/schemes/` - List all schemes
- `POST /api/schemes/` - Create new scheme
- `GET /api/schemes/{id}/` - Get scheme details
- `PUT /api/schemes/{id}/` - Update scheme
- `DELETE /api/schemes/{id}/` - Delete scheme
- `GET /api/schemes/statistics/` - Get scheme statistics

### Scheme Applications
- `GET /api/scheme-applications/` - List all applications
- `POST /api/scheme-applications/` - Create new application
- `GET /api/scheme-applications/{id}/` - Get application details
- `PATCH /api/scheme-applications/{id}/` - Update application status
- `DELETE /api/scheme-applications/{id}/` - Delete application
- `GET /api/scheme-applications/statistics/` - Get application statistics

## Features

### Authentication System 🔐
- **Two Login Types**:
  - **Farmer Login** 👨‍🌾: Limited access for farmers to view their data
  - **Admin Login** 🔐: Full system access for administrators
- **Role-Based Access Control**: Different features visible based on user type
- **Protected Routes**: Unauthorized users cannot access restricted pages
- **Demo Credentials**:
  - Admin: `admin` / `admin123`
  - Farmer: Any username/password combination

### For Administrators
- **Farmer Management**: Add, edit, view farmer profiles
- **Land Management**: Track land parcels and their details
- **Crop Tracking**: Monitor crop sowing, harvesting, and yields
- **Scheme Management**: Create and manage agricultural schemes
- **Application Processing**: Review and approve/reject scheme applications
- **Dashboard Analytics**: View statistics and key metrics

### For Users
- **Farmer Profiles**: Detailed view of farmer information
- **Scheme Browsing**: View available agricultural schemes
- **Application Tracking**: Monitor application status

## Design Features

The application includes a modern, user-friendly interface with:
- Green-themed color scheme representing agriculture
- Responsive design for mobile and desktop
- Intuitive navigation
- Data tables with search functionality
- Form validation
- Status badges for applications
- Statistical dashboard

## Development Notes

### Django Admin
Access the Django admin panel at `http://localhost:8000/admin/` with your superuser credentials.

### CORS Configuration
The backend is configured to accept requests from `http://localhost:3000`. Update `CORS_ALLOWED_ORIGINS` in `settings.py` for production.

### Database
The project uses SQLite for development. For production, configure PostgreSQL or MySQL in `settings.py`.

## Future Enhancements

- User authentication and role-based access control
- File upload for documents
- SMS/Email notifications
- Mobile application
- Advanced reporting and analytics
- GIS mapping integration
- Multi-language support
- Payment integration for scheme fees

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is created for educational and agricultural development purposes.

## Support

For issues and questions, please create an issue in the repository or contact the development team.

---

**Built with ❤️ for farmers and agricultural development**
