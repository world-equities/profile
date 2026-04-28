// Force CV download as file instead of opening in browser
document.addEventListener('DOMContentLoaded', function () {
  const downloadBtn = document.getElementById('download-cv');
  if (downloadBtn && window.location.protocol.startsWith('http')) {
    downloadBtn.addEventListener('click', function (e) {
      e.preventDefault();
      fetch(downloadBtn.href)
        .then(function (res) { return res.blob(); })
        .then(function (blob) {
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'kalaivani-resume.pdf';
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        })
        .catch(function () {
          // Fallback: let browser handle natively
          window.open(downloadBtn.href);
        });
    });
  }
});

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  navToggle.addEventListener('click', function () {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });

  // Active nav highlighting on scroll (throttled)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#nav-menu a, #mobile-menu a');
  let scrollTicking = false;

  function highlightNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('text-white', 'bg-white/5');
          if (link.getAttribute('href') === '#' + id && !link.classList.contains('bg-brand-600')) {
            link.classList.add('text-white');
          }
        });
      }
    });
    scrollTicking = false;
  }
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      requestAnimationFrame(highlightNav);
      scrollTicking = true;
    }
  });
});
// Proficiency Chart
document.addEventListener('DOMContentLoaded', function () {
  function initChart() {
    var canvas = document.getElementById('experienceChart');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['ABAP Cloud', 'RAP', 'OData', 'CDS Views', 'S/4HANA', 'SQL'],
        datasets: [{
          label: 'Proficiency',
          data: [9, 8, 9, 9, 7, 7],
          backgroundColor: [
            'rgba(99, 102, 241, 0.7)',
            'rgba(129, 140, 248, 0.7)',
            'rgba(139, 92, 246, 0.7)',
            'rgba(167, 139, 250, 0.7)',
            'rgba(79, 70, 229, 0.7)',
            'rgba(99, 102, 241, 0.5)'
          ],
          borderRadius: 6,
          borderWidth: 0,
          barThickness: 28
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            titleColor: '#e2e8f0',
            bodyColor: '#818cf8',
            borderColor: 'rgba(255,255,255,0.05)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#6b7280', font: { size: 11, weight: '500' } },
            border: { display: false }
          },
          y: {
            beginAtZero: true,
            max: 10,
            grid: { color: 'rgba(255,255,255,0.03)' },
            ticks: { color: '#6b7280', font: { size: 11 }, stepSize: 2 },
            border: { display: false }
          }
        }
      }
    });
  }

  // Chart.js is loaded with defer — it may not be ready at DOMContentLoaded on slow connections
  if (typeof Chart !== 'undefined') {
    initChart();
  } else {
    // Wait for the deferred script to load
    var chartScript = document.querySelector('script[src*="chart.js"]');
    if (chartScript) {
      chartScript.addEventListener('load', initChart);
    }
  }
});

// Cal.com - open modal on Book a Call button clicks
document.addEventListener('DOMContentLoaded', function () {
  function openCalModal() {
    if (window.Cal) {
      Cal("modal", {
        calLink: "kalaivani/45-min-meeting",
        config: { layout: "month_view" }
      });
    }
  }
  var heroBtn = document.getElementById('hero-book-call');
  var connectBtn = document.getElementById('connect-book-call');
  if (heroBtn) heroBtn.addEventListener('click', openCalModal);
  if (connectBtn) connectBtn.addEventListener('click', openCalModal);
});

 