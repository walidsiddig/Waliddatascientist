// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

// GitHub API Integration
class GitHubAPI {
    constructor(username) {
        this.username = username;
        this.baseURL = 'https://api.github.com';
    }

    async fetchUserRepos() {
        try {
            const response = await fetch(`${this.baseURL}/users/${this.username}/repos?sort=updated&per_page=6`);
            if (!response.ok) {
                throw new Error('Failed to fetch repositories');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching GitHub repos:', error);
            return [];
        }
    }

    async fetchUserProfile() {
        try {
            const response = await fetch(`${this.baseURL}/users/${this.username}`);
            if (!response.ok) {
                throw new Error('Failed to fetch user profile');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching GitHub profile:', error);
            return null;
        }
    }
}

// Project Card Component
class ProjectCard {
    constructor(project) {
        this.project = project;
    }

    createCard() {
        const card = document.createElement('div');
        card.className = 'project-card fade-in-up';
        
        const languages = this.project.language ? [this.project.language] : [];
        const techTags = languages.map(lang => `<span class="tech-tag">${lang}</span>`).join('');
        
        card.innerHTML = `
            <h3 class="project-title">${this.project.name}</h3>
            <p class="project-description">${this.project.description || 'A data science project showcasing machine learning and data analysis techniques.'}</p>
            <div class="project-tech">${techTags}</div>
            <div class="project-links">
                <a href="${this.project.html_url}" target="_blank" class="project-link">
                    <i class="fab fa-github"></i> View on GitHub
                </a>
            </div>
        `;
        
        return card;
    }
}

// Load GitHub Projects
async function loadGitHubProjects(username) {
    if (!username) {
        // Show placeholder projects if no username provided
        showPlaceholderProjects();
        return;
    }

    const githubAPI = new GitHubAPI(username);
    const projectsContainer = document.getElementById('projects-container');
    
    // Show loading state
    projectsContainer.innerHTML = `
        <div class="project-card loading">
            <div class="project-placeholder">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Loading projects from GitHub...</p>
            </div>
        </div>
    `;

    try {
        const repos = await githubAPI.fetchUserRepos();
        const profile = await githubAPI.fetchUserProfile();
        
        // Update GitHub link
        const githubLink = document.getElementById('github-link');
        if (githubLink && profile) {
            githubLink.href = profile.html_url;
        }

        if (repos.length === 0) {
            showNoProjectsMessage();
            return;
        }

        // Clear loading state
        projectsContainer.innerHTML = '';
        
        // Create project cards
        repos.forEach((repo, index) => {
            const projectCard = new ProjectCard(repo);
            const card = projectCard.createCard();
            
            // Add staggered animation
            setTimeout(() => {
                projectsContainer.appendChild(card);
            }, index * 100);
        });

    } catch (error) {
        console.error('Error loading projects:', error);
        showErrorLoadingProjects();
    }
}

// Show placeholder projects
function showPlaceholderProjects() {
    const projectsContainer = document.getElementById('projects-container');
    
    const projects = [
        {
            title: "Beta Bank Customer Churn Prediction",
            description: "Advanced machine learning model to predict customer churn using ensemble methods, achieving F1 score of 0.59+ on imbalanced banking data. Features comprehensive EDA, class imbalance handling, and multiple ML algorithms including Random Forest and Gradient Boosting.",
            tech: ["Python", "scikit-learn", "pandas", "numpy", "matplotlib", "seaborn", "Random Forest", "Logistic Regression"],
            features: ["Customer Retention Analysis", "Class Imbalance Handling", "Ensemble Methods", "Feature Engineering", "Model Validation", "AUC-ROC Analysis"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/customer-churn-for-Beta-Bank"
        },
        {
            title: "The Film Junky Union - Sentiment Analysis",
            description: "Natural Language Processing project for The Film Junky Union community, building an automated system to detect negative movie reviews from IMDB dataset. Achieved F1 score of 0.85+ using text preprocessing, TF-IDF vectorization, and advanced ML models including Logistic Regression and LightGBM.",
            tech: ["Python", "scikit-learn", "pandas", "numpy", "TF-IDF", "LightGBM", "NLP", "Text Preprocessing"],
            features: ["Sentiment Classification", "Text Preprocessing", "TF-IDF Vectorization", "Logistic Regression", "LightGBM", "F1 Score Optimization"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/The-Film-Junky-Union"
        },
        {
            title: "Gold Ore Recovery Process Optimization",
            description: "Predictive modeling for gold ore recovery efficiency at two key production stages (rougher and final outputs). Built regression models to estimate recovery rates using Symmetric Mean Absolute Percentage Error (sMAPE) metric, focusing on reliability and consistency across mining process stages.",
            tech: ["Python", "scikit-learn", "pandas", "numpy", "Random Forest", "Decision Tree", "Cross Validation"],
            features: ["Process Optimization", "Regression Modeling", "sMAPE Evaluation", "Data Preprocessing", "Feature Analysis", "Model Validation"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/Gold-ore-recovery-process"
        },
        {
            title: "Video Game Sales Forecasting",
            description: "Comprehensive analysis and forecasting of video game sales across different platforms and regions. Utilized statistical analysis, data visualization with Plotly, and exploratory data analysis to identify trends and patterns in the gaming industry.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "plotly", "scipy", "Statistical Analysis"],
            features: ["Sales Forecasting", "Market Analysis", "Interactive Visualizations", "Statistical Testing", "Trend Analysis", "Platform Comparison"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/Video-Game-Sales-Forecasting"
        },
        {
            title: "The Sure Tomorrow Insurance - ML Solutions",
            description: "Multi-task machine learning project for insurance company including customer similarity analysis, benefit prediction, linear regression modeling, and data privacy protection through data masking algorithms. Demonstrated comprehensive ML pipeline with multiple algorithms.",
            tech: ["Python", "scikit-learn", "pandas", "numpy", "KNN", "Logistic Regression", "Linear Regression", "Data Masking"],
            features: ["Customer Similarity", "Benefit Prediction", "Data Privacy", "Multiple ML Tasks", "Model Comparison", "Data Protection"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/The-Sure-Tomorrow-insurance"
        },
        {
            title: "Rusty Bargain Used Car Price Prediction",
            description: "Machine learning model to determine market value of used cars for a car sales service app. Focused on prediction quality, speed, and training time optimization. Implemented comprehensive data preprocessing and feature engineering for automotive data.",
            tech: ["Python", "pandas", "numpy", "scikit-learn", "Data Preprocessing", "Feature Engineering", "Regression"],
            features: ["Price Prediction", "Data Cleaning", "Feature Engineering", "Model Optimization", "Performance Tuning", "Automotive Analytics"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/Rusty-Bargain-used-car-sales"
        },
        {
            title: "Sweet Lift Taxi - Time Series Forecasting",
            description: "Time series forecasting model to predict taxi orders for the next hour, helping optimize driver allocation during peak hours. Achieved RMSE < 48 on test set using time series analysis and regression techniques.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "scikit-learn", "Time Series", "Regression"],
            features: ["Time Series Analysis", "Demand Forecasting", "Peak Hour Optimization", "RMSE Optimization", "Hourly Predictions", "Resource Planning"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/Sweet-Lift-Taxi-company"
        },
        {
            title: "OilyGiant Mining - Oil Well Profitability Analysis",
            description: "Geological data analysis to identify the most profitable and low-risk region for developing new oil wells. Used linear regression models, bootstrapping techniques, and risk assessment to estimate profits for top 200 wells in each region.",
            tech: ["Python", "pandas", "numpy", "scikit-learn", "matplotlib", "seaborn", "Linear Regression", "Bootstrapping"],
            features: ["Geological Analysis", "Profit Estimation", "Risk Assessment", "Bootstrapping", "Regional Comparison", "Investment Optimization"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/OilyGiant-mining-company"
        },
        {
            title: "Mobile Carrier Megaline - Plan Recommendation",
            description: "Classification model to recommend optimal mobile plans (Smart vs Ultra) based on user behavior patterns. Achieved target accuracy ≥ 0.75 using multiple classification algorithms including Decision Trees, Random Forest, and Logistic Regression.",
            tech: ["Python", "pandas", "scikit-learn", "Decision Tree", "Random Forest", "Logistic Regression", "Classification"],
            features: ["Plan Recommendation", "User Behavior Analysis", "Classification Modeling", "Accuracy Optimization", "Business Intelligence", "Customer Segmentation"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/Mobile-carrier-Megaline"
        },
        {
            title: "Chicago Taxi Performance Analysis",
            description: "Comprehensive analysis of taxi service data in Chicago including ride patterns, company performance evaluation, and hypothesis testing. Used statistical analysis to test ride duration differences and identify trends in ride frequency and popular locations.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "scipy", "Statistical Testing", "Hypothesis Testing"],
            features: ["Performance Analysis", "Hypothesis Testing", "Statistical Analysis", "Trend Identification", "Company Comparison", "Location Analytics"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/Evaluate-taxi-company-performance"
        },
        {
            title: "Supermarket Chain Good Seed Analysis",
            description: "Performed exploratory data analysis and statistical testing to evaluate product and customer trends for a supermarket chain. Analyzed sales patterns, customer demographics, and product performance to provide business insights.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "Statistical Testing", "EDA"],
            features: ["Sales Analysis", "Customer Demographics", "Product Performance", "Statistical Testing", "Business Insights", "Trend Analysis"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/supermarket-chain-Good-Seed"
        },
        {
            title: "Telecom Operator Customer Churn Prediction",
            description: "Built machine learning models to predict customer churn using contract, demographic, and service data. Conducted EDA, feature engineering, and handled class imbalance. LightGBM achieved ROC-AUC 0.998, providing insights to optimize retention strategies.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "scikit-learn", "LightGBM", "Machine Learning", "EDA", "Feature Engineering"],
            features: ["Data preprocessing & feature engineering", "Churn behavior analysis (contracts, tenure, services)", "and service usage", "Model comparison & selection", "Actionable churn insights for retention"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/The-telecom-operator-Interconnect"
        },
        {
            title: "Instacart Customer Behavior EDA",
            description: "Comprehensive exploratory data analysis of customer behavior and purchasing patterns from the Instacart dataset. Analyzed shopping patterns by time, reorder frequency, product preferences, and order sizes to generate actionable insights for operational efficiency and marketing optimization.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "EDA", "Customer Analytics"],
            features: ["Customer Behavior Analysis", "Shopping Pattern Analysis", "Time-based Insights", "Product Preference Analysis", "Reorder Analysis", "Business Recommendations"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/instacart-shopping-habits"
        },
        {
            title: "Megaline Telecom Plan Revenue Analysis",
            description: "Statistical analysis comparing revenue performance between Surf and Ultimate prepaid plans for Megaline telecom operator. Analyzed client behavior, call patterns, and text messaging data from 500 clients to determine which plan generates more revenue and inform advertising budget decisions.",
            tech: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "scipy", "Statistical Analysis"],
            features: ["Revenue Analysis", "Plan Comparison", "Client Behavior Analysis", "Statistical Testing", "Business Intelligence", "Marketing Optimization"],
            github: "https://github.com/walidsiddig/Data_science_projects_TripleTen/tree/main/telecom-operator-Megaline"
        },
    ];

    projectsContainer.innerHTML = '';
    
    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card fade-in-up';
        
        const featuresSection = `
            <div class="project-features">
                <h4>Key Features:</h4>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        
        const projectLinks = `
            <div class="project-links">
                <a href="${project.github}" target="_blank" class="project-link">
                    <i class="fab fa-github"></i> View on GitHub
                </a>
            </div>
        `;
        
        card.innerHTML = `
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            ${featuresSection}
            <div class="project-tech">
                ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            ${projectLinks}
        `;
        
        setTimeout(() => {
            projectsContainer.appendChild(card);
        }, index * 100);
    });
}

// Show no projects message
function showNoProjectsMessage() {
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = `
        <div class="project-card">
            <div class="project-placeholder">
                <i class="fas fa-folder-open"></i>
                <p>No public repositories found. Check back later!</p>
            </div>
        </div>
    `;
}

// Show error loading projects
function showErrorLoadingProjects() {
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = `
        <div class="project-card">
            <div class="project-placeholder">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Unable to load projects. Please check your GitHub username.</p>
            </div>
        </div>
    `;
}

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Create mailto link
        const mailtoLink = `mailto:siddig.walid@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        showNotification('Email client opened! Please send your message.', 'success');
        
        // Reset form
        this.reset();
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00d4ff' : '#333'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Resume Download Handler
const resumeDownload = document.getElementById('resume-download');
if (resumeDownload) {
    resumeDownload.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Resume download will be available soon!', 'info');
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.project-card, .skill-item, .timeline-item');
    elementsToAnimate.forEach(el => observer.observe(el));
    
    // Load placeholder projects initially
    showPlaceholderProjects();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(style);

// Export functions for external use
window.loadGitHubProjects = loadGitHubProjects;
window.GitHubAPI = GitHubAPI;
