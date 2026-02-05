
<?php
session_start();
require 'db.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

$tab = $_GET['tab'] ?? 'dashboard';
$user_id = $_SESSION['user_id'];
$user_name = $_SESSION['user_name'];

// Fetch Global Stats
$total_resolved = $pdo->query("SELECT COUNT(*) FROM pms_records WHERE status = 'Resolved'")->fetchColumn();
$active_tasks = $pdo->query("SELECT COUNT(*) FROM pms_records WHERE status != 'Resolved'")->fetchColumn();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IICTD Infrastructure Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet">
</head>
<body>
    <div class="app-container">
        <!-- Sidebar -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <div class="brand">
                    <img src="logo.png" alt="IICTD Logo" class="brand-logo-img">
                    <span class="brand-name">IICTD</span>
                </div>
                <p style="font-size:9px; text-transform:uppercase; font-weight:900; letter-spacing:0.3em; color:#818cf8; margin-left: 5px;">Admin Command</p>
            </div>

            <nav class="sidebar-nav">
                <p class="nav-section-title">Operations Console</p>
                
                <a href="?tab=dashboard" class="nav-link <?= $tab == 'dashboard' ? 'active' : '' ?>">
                    <i data-lucide="layout-dashboard"></i>
                    <span>Dashboard</span>
                </a>

                <a href="?tab=logs" class="nav-link <?= $tab == 'logs' ? 'active' : '' ?>">
                    <i data-lucide="list-todo"></i>
                    <span>Issue Logs</span>
                </a>

                <a href="?tab=registry" class="nav-link <?= $tab == 'registry' ? 'active' : '' ?>">
                    <i data-lucide="briefcase"></i>
                    <span>Technical Registry</span>
                </a>
            </nav>

            <div class="sidebar-footer">
                <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">
                    <div style="width:40px; height:40px; border-radius:12px; background:#4f46e5; display:flex; align-items:center; justify-content:center; font-weight:900;">
                        <?= substr($user_name, 0, 2) ?>
                    </div>
                    <div>
                        <p style="font-size:12px; font-weight:900;"><?= $user_name ?></p>
                        <p style="font-size:9px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.1em;"><?= $user_id ?></p>
                    </div>
                </div>
                <a href="logout.php" style="display:flex; align-items:center; justify-content:center; gap:0.5rem; text-decoration:none; padding:0.75rem; border-radius:12px; background:#111827; border:1px solid #1e293b; color:#94a3b8; font-size:10px; font-weight:900; text-transform:uppercase;">
                    <i data-lucide="log-out" style="width:14px; height:14px;"></i> Terminate Session
                </a>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Background Watermark -->
            <div class="dashboard-watermark"></div>

            <?php if ($tab == 'dashboard'): ?>
                <div style="margin-bottom:2rem; position: relative; z-index: 2;">
                    <h2 style="font-size:2rem; font-weight:900; text-transform:uppercase; letter-spacing:-0.05em; line-height:1;">Infrastructure Command</h2>
                    <p style="font-size:12px; font-weight:700; color:#64748b; margin-top:0.5rem;">Real-time PHP/MySQL Data Stream</p>
                </div>

                <div class="grid-12" style="margin-bottom:2rem; position: relative; z-index: 2;">
                    <div class="metric-card success" style="grid-column: span 4;">
                        <span class="card-title" style="color:#059669;">Registry Resolved</span>
                        <p class="card-value" style="color:#064e3b; margin-top:0.5rem;"><?= $total_resolved ?></p>
                    </div>
                    <div class="metric-card info" style="grid-column: span 4;">
                        <span class="card-title" style="color:#4f46e5;">Active Execution</span>
                        <p class="card-value" style="color:#1e1b4b; margin-top:0.5rem;"><?= $active_tasks ?></p>
                    </div>
                    <div class="metric-card dark" style="grid-column: span 4; position:relative;">
                        <img src="logo.png" style="position:absolute; top:1rem; right:1rem; width:80px; height:80px; opacity:0.15; filter: grayscale(1);">
                        <span class="card-title" style="color:#94a3b8;">System Health</span>
                        <p style="font-size:1.875rem; font-weight:900; margin-top:0.5rem;">98.4% UPTIME</p>
                        <p style="font-size:10px; color:#10b981; font-weight:900; text-transform:uppercase; margin-top:1rem; letter-spacing:0.1em;">Secure Session Active</p>
                    </div>
                </div>

                <div class="grid-12" style="position: relative; z-index: 2;">
                    <div class="card" style="grid-column: span 8;">
                        <h3 class="card-title">Performance Trend</h3>
                        <div class="chart-container">
                            <canvas id="mainChart"></canvas>
                        </div>
                    </div>
                    <div class="card" style="grid-column: span 4;">
                        <h3 class="card-title">Service Load</h3>
                        <div class="chart-container">
                            <canvas id="pieChart"></canvas>
                        </div>
                    </div>
                </div>

                <script>
                    const ctxMain = document.getElementById('mainChart').getContext('2d');
                    new Chart(ctxMain, {
                        type: 'line',
                        data: {
                            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                            datasets: [{
                                label: 'Completion',
                                data: [65, 40, 85, 50, 90, 70, 100],
                                borderColor: '#4F46E5',
                                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                fill: true,
                                tension: 0.4,
                                borderWidth: 6
                            }]
                        },
                        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
                    });

                    const ctxPie = document.getElementById('pieChart').getContext('2d');
                    new Chart(ctxPie, {
                        type: 'doughnut',
                        data: {
                            labels: ['Server', 'Network', 'Project'],
                            datasets: [{
                                data: [45, 40, 15],
                                backgroundColor: ['#4F46E5', '#10B981', '#F472B6'],
                                borderWidth: 0
                            }]
                        },
                        options: { responsive: true, maintainAspectRatio: false, cutout: '70%' }
                    });
                </script>
            <?php endif; ?>
        </main>
    </div>
    <script>lucide.createIcons();</script>
</body>
</html>
