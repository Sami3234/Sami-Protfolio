# Sami Khan - MERN Stack, Java & Python Developer

A modern, responsive portfolio website showcasing my skills in MERN Stack, Java, and Python development. Built with React, Vite, and Node.js featuring a beautiful UI with Tailwind CSS and a robust backend API.

## 🚀 About Me

Hi, I'm **Sami Khan** from Vehari, Pakistan 🇵🇰, a passionate **Full Stack Developer** with 1.5 years of experience. Currently pursuing **Bachelor of Software Engineering (BSSE)** at COMSATS University Islamabad, Vehari Campus (3rd semester, Fall 2024). I love building high-performance **web apps, scalable systems, and automation tools**.

### 💻 Technologies & Skills

* **Frontend:** React.js, Next.js, Tailwind CSS, Bootstrap
* **Backend:** Node.js, Express.js, REST APIs, Java, Flask (Python)
* **Database:** MongoDB, MySQL, Firebase
* **Other Tools:** Git, GitHub, Docker, Postman
* **Languages:** Java, JavaScript, TypeScript, Python

### 🎓 Education & Training

* **Bachelor of Software Engineering (BSSE)** - COMSATS University Islamabad, Vehari Campus (2024 - Present, 3rd Semester)
* **Intermediate in Computer Science** - Leads College, Vehari (2021 - 2022)
* **MERN Stack Development Course** - We Connect Software House, Vehari (2025)
* **Computer Fundamentals Course** - Vocational Training Institute, Vehari (2023)

### 📂 Featured Projects

* **E-Commerce Platform (MERN Stack)** - Full-stack e-commerce with authentication, cart system, admin panel
* **Java Management System** - Comprehensive management system with CRUD operations and JWT
* **Portfolio Website (Next.js)** - Modern portfolio with responsive design and SEO optimization
* **Blog Platform (React + Firebase)** - Blogging platform with markdown support and real-time features
* **REST API (Node.js & Express)** - Robust API service with authentication and documentation
* **Python Flask Data Processing API** - Data processing and automation API with analytics features

### 🤝 Connect with Me

📧 **Email:** kk34samikhan@gmail.com  
🔗 **GitHub:** [Sami3234](https://github.com/Sami3234)  
🔗 **TikTok:** [@m.sami_daha](https://www.tiktok.com/@m.sami_daha)

## 🚀 Features

### Frontend (React + Vite)
- **Modern Design**: Clean and professional portfolio layout
- **Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: CSS animations and transitions
- **Interactive Components**: Dynamic project filtering and contact form
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Performance Optimized**: Fast loading with Vite build tool

### Backend (Node.js + Express)
- **RESTful API**: Clean API endpoints for projects and contact
- **Email Integration**: Contact form with email notifications
- **CORS Enabled**: Cross-origin resource sharing for frontend integration
- **Error Handling**: Comprehensive error handling and validation
- **Production Ready**: Environment-based configuration

## 📁 Project Structure

```
Protfolio/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── backend/                  # Node.js backend API
│   ├── routes/
│   │   ├── contact.js
│   │   └── projects.js
│   ├── server.js
│   ├── env.example
│   └── package.json
└── README.md
```

## 🛠️ Technologies Used

### Frontend
- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **JavaScript (ES6+)**: Modern JavaScript features

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **Nodemailer**: Email sending functionality
- **CORS**: Cross-origin resource sharing

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

5. Start the development server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

## 📧 Email Configuration

To enable the contact form functionality:

1. Create a Gmail account or use an existing one
2. Enable 2-factor authentication
3. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
4. Update the `.env` file with your email credentials

## 🌐 API Endpoints

### Contact API
- `POST /api/contact/send` - Send contact form message
- `GET /api/contact/info` - Get contact information

### Projects API
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `GET /api/projects/categories/list` - Get project categories
- `GET /api/projects/featured/list` - Get featured projects

### Health Check
- `GET /api/health` - API health status

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `frontend/src/components/Hero.jsx` - Name and description
- `frontend/src/components/About.jsx` - Personal details and experience
- `frontend/src/components/Skills.jsx` - Skills and certifications
- `frontend/src/components/Projects.jsx` - Project details
- `frontend/src/components/Contact.jsx` - Contact information

### Styling
- Modify `frontend/tailwind.config.js` for custom colors and fonts
- Update `frontend/src/index.css` for additional custom styles

### Backend Data
- Update `backend/routes/projects.js` with your project data
- Modify `backend/routes/contact.js` for contact information

## 📦 Build for Production

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
npm start
```

## 🔧 Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

## 🌟 Features Overview

### Home Section
- Animated hero section with rotating text
- Call-to-action buttons
- Smooth scroll navigation

### About Section
- Personal information and photo
- Experience timeline
- Education details

### Skills Section
- Animated skill bars
- Categorized skills (Frontend, Backend, Tools)
- Additional skills and certifications

### Projects Section
- Interactive project cards
- Category filtering
- Featured projects highlighting
- Live demo and GitHub links

### Contact Section
- Functional contact form
- Email integration
- Social media links
- Availability status

### Footer
- Quick navigation links
- Social media integration
- Back to top button

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 📞 Contact

- **Name**: Sami Khan
- **Email**: kk34samikhan@gmail.com
- **Location**: Vehari, Pakistan 🇵🇰
- **Education**: BSSE 3rd Semester, COMSATS University Islamabad, Vehari Campus
- **Experience**: 1.5 Years Full Stack Development
- **GitHub**: [Sami3234](https://github.com/Sami3234)
- **TikTok**: [@m.sami_daha](https://www.tiktok.com/@m.sami_daha)

---

Made with ❤️ by Sami Khan
