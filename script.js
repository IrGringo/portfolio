// Translations
const translations = {
  en: {
    nav: { home: "Home", about: "About", skills: "Skills", dashboard: "Dashboard", projects: "Projects", contact: "Contact" },
    hero: { greeting: "Hello, I'm", role: "Data Analyst", tagline: "Transforming complex data into actionable insights through statistical analysis and compelling visualizations."},
    about: { title: "About Me", content: "I am a passionate data analyst with expertise in statistical analysis and data visualization. I specialize in transforming raw data into meaningful insights that drive business decisions. With a strong background in Python, Excel, SQL and Power BI, I help organizations uncover hidden patterns and optimize their strategies through data-driven approaches."},
    skills: { title: "Technical Skills", programming: "Programming", visualization: "Visualization", databases: "Databases", analytics: "Analytics" },
    dashboard: { title: "Interactive Dashboard", subtitle: "Real-time data visualization showcase demonstrating analytics capabilities", revenue: "Revenue Trends", sales: "Sales by Category", market: "Market Share" },
    projects: { title: "Featured Projects", view: "View Project", project1: { title: "Financial Performance Dashboard", desc: "A multi-country financial analysis revealing key insights into sales performance,profitability, customer segments, and trends to support data-driven decision-making." }, project2: { title: "Customer & Seasonality Insights", desc: "The project highlights the impact of rainfall and crop types on productivity,helping identify key trends and optimize decision-making." }, project3: { title: "Customer behavior & Revenue Drivers", desc: "Interactive dashboard highlights customer behavior, revenue drivers, and strategic segments." } },
    contact: { title: "Get In Touch", name: "Name", email: "Email", message: "Message", send: "Send Message", success: "Message sent successfully! I'll get back to you soon." },
    footer: { rights: "All rights reserved" }
  },
  fr: {
    nav: { home: "Accueil", about: "À Propos", skills: "Compétences", dashboard: "Tableau de Bord", projects: "Projets", contact: "Contact" },
    hero: { greeting: "Bonjour, je suis", role: "Analyste de Données", tagline: "Transformer des données complexes en insights actionnables grâce à l'analyse statistique et des visualisations convaincantes." },
    about: { title: "À Propos de Moi", content: "Je suis un analyste de données passionné avec une expertise en analyse statistique et visualisation de données. Je me spécialise dans la transformation de données brutes en insights significatifs qui pilotent les décisions business. Avec une solide expérience en Python, Excel, SQL et Power BI, j'aide les organisations à découvrir des patterns cachés et à optimiser leurs stratégies via des approches data-driven."},
    skills: { title: "Compétences Techniques", programming: "Programmation", visualization: "Visualisation", databases: "Bases de Données", analytics: "Analytique" },
    dashboard: { title: "Tableau de Bord Interactif", subtitle: "Démonstration de visualisation de données en temps réel démontrant les capacités d'analyse", revenue: "Tendances des Revenus", sales: "Ventes par Catégorie", market: "Part de Marché" },
    projects: { title: "Projets Phares", view: "Voir le Projet", project1: { title: "Tableau de bord de performance financière", desc: "Une analyse financière multi-pays révélant des insights clés sur les performances de vente, la rentabilité,les segments de clientèle et les tendances afin de soutenir une prise de décision basée sur les données." }, project2: { title: "Insights sur les clients et la saisonnalité", desc: "Le projet met en évidence l’impact des précipitations et des types de cultures sur la productivité agricole, permettant d'identifier les tendances clés et à optimiser la prise de décision." }, project3: { title: "Comportement des clients & facteurs de croissance", desc: "Un tableau de bord interactif mettant en évidence le comportement des clients, les facteurs de croissance et les segments stratégiques." } },
    contact: { title: "Contactez-Moi", name: "Nom", email: "Email", message: "Message", send: "Envoyer", success: "Message envoyé avec succès ! Je vous répondrai bientôt." },
    footer: { rights: "Tous droits réservés" }
  }
};

let currentLang = 'en';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Lucide icons
  lucide.createIcons();
  
  // Check for saved language preference
  const savedLang = localStorage.getItem('portfolio-lang');
  if (savedLang && savedLang !== currentLang) {
    switchLanguage(savedLang);
  }
  
  // Initialize charts
  initCharts();
  
  // Animate skill bars on scroll
  animateSkillBars();
});

// Language Switcher
function switchLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('portfolio-lang', lang);
  
  // Update buttons
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
  
  // Update all elements with data-i18n attribute
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const keys = el.getAttribute('data-i18n').split('.');
    let value = translations[lang];
    
    for (const key of keys) {
      if (value) value = value[key];
    }
    
    if (value) {
      el.classList.add('fade-in');
      el.textContent = value;
      setTimeout(() => el.classList.remove('fade-in'), 300);
    }
  });
  
  // Update charts labels if needed
  updateChartLabels(lang);
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
}

// Handle Contact Form
function handleSubmit(e) {
  e.preventDefault();
  
  // Simulate form submission
  const successMsg = document.getElementById('successMessage');
  successMsg.classList.remove('hidden');
  
  // Reset form
  e.target.reset();
  
  // Hide success message after 5 seconds
  setTimeout(() => {
    successMsg.classList.add('hidden');
  }, 5000);
}

// Initialize Charts
let revenueChart, salesChart, marketChart;

function initCharts() {
  // Common chart options
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#94a3b8', font: { family: 'Inter' } }
      }
    },
    scales: {
      y: {
        grid: { color: '#334155' },
        ticks: { color: '#94a3b8' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8' }
      }
    }
  };
  
  // Revenue Chart (Line)
  const revenueCtx = document.getElementById('revenueChart').getContext('2d');
  revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Revenue ($K)',
        data: [65, 78, 90, 85, 95, 110],
        borderColor: '#06b6d4',
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: commonOptions
  });
  
  // Sales Chart (Bar)
  const salesCtx = document.getElementById('salesChart').getContext('2d');
  salesChart = new Chart(salesCtx, {
    type: 'bar',
    data: {
      labels: ['Electronics', 'Clothing', 'Food', 'Home', 'Sports'],
      datasets: [{
        label: 'Sales',
        data: [450, 380, 320, 290, 210],
        backgroundColor: [
          '#3b82f6',
          '#06b6d4',
          '#6366f1',
          '#8b5cf6',
          '#a855f7'
        ]
      }]
    },
    options: {
      ...commonOptions,
      scales: {
        y: {
          grid: { color: '#334155' },
          ticks: { color: '#94a3b8' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#94a3b8' }
        }
      }
    }
  });
  
  // Market Chart (Doughnut)
  const marketCtx = document.getElementById('marketChart').getContext('2d');
  marketChart = new Chart(marketCtx, {
    type: 'doughnut',
    data: {
      labels: ['Irrigation Equipment', 'Animal Feed', 'Fertilizers', 'Seeds'],
      datasets: [{
        data: [35, 25, 22, 18],
        backgroundColor: ['#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, padding: 15 }
        }
      }
    }
  });
}

function updateChartLabels(lang) {
  if (!revenueChart || !salesChart || !marketChart) return;
  
  const labels = {
    en: {
      revenue: 'Revenue ($K)',
      sales: 'Sales',
      market: ['Irrigation Equipment', 'Animal Feed', 'Fertilizers', 'Seeds']
    },
    fr: {
      revenue: 'Revenus ($K)',
      sales: 'Ventes',
      market: ['Equipemens irrigation', 'Aliments pour animaux', 'Engrais', 'Semences']
    }
  };
  
  revenueChart.data.datasets[0].label = labels[currentLang].revenue;
  salesChart.data.datasets[0].label = labels[currentLang].sales;
  marketChart.data.labels = labels[currentLang].market;
  
  revenueChart.update();
  salesChart.update();
  marketChart.update();
}

// Animate Skill Bars on Scroll
function animateSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.skill-bar');
        bars.forEach(bar => {
          const width = bar.style.width;
          bar.style.width = '0';
          setTimeout(() => {
            bar.style.width = width;
          }, 100);
        });
        observer.unobserve(entry.target);
      }
    });
  });
  
  const skillsSection = document.getElementById('skills');
  if (skillsSection) observer.observe(skillsSection);
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu if open
      document.getElementById('mobile-menu').classList.add('hidden');
    }
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
  const mobileMenu = document.getElementById('mobile-menu');
  const menuButton = e.target.closest('button[onclick="toggleMobileMenu()"]');
  
  if (!mobileMenu.contains(e.target) && !menuButton && !mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.add('hidden');
  }
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const data = new FormData(form);

    const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    });

    if (response.ok) {
        alert("Message envoyé avec succès !");
        form.reset(); // ← ceci vide le formulaire
    } else {
        alert("Erreur lors de l'envoi.");
    }
});