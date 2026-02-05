<?php
$records = $_SESSION['pms_records'];
$resolved = count(array_filter($records, fn($r) => $r['status'] === 'Resolved'));
$total = count($records);
$uptime = 98.4;
?>
<div class="h-full overflow-y-auto p-6 bg-[#F1F5F9]">
    <div class="flex justify-between items-center mb-6">
        <div>
            <h2 class="text-2xl font-black text-slate-800 tracking-tight uppercase">Infrastructure Team System (PHP Controller)</h2>
            <p class="text-slate-500 text-sm font-medium">Real-time health monitoring via server-side session data.</p>
        </div>
    </div>

    <div class="grid grid-cols-12 gap-6 mb-6">
        <!-- Quick Summary Cards -->
        <div class="col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
            <div class="w-32 h-32 mb-4 bg-red-50 rounded-full flex items-center justify-center p-4 border-4 border-red-100">
                <i data-lucide="shield-check" class="w-full h-full text-[#B91C1C]"></i>
            </div>
            <h3 class="text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Team Status</h3>
            <p class="text-xs font-bold text-slate-700 leading-tight uppercase tracking-tighter">
                Infrastructure And ICT Department
            </p>
        </div>

        <!-- Performance Chart -->
        <div class="col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 class="text-sm font-bold text-slate-700 mb-4 border-b pb-2">Uptime Performance</h3>
            <div class="h-48">
                <canvas id="performanceChart"></canvas>
            </div>
        </div>

        <!-- AI Insight Card -->
        <div class="col-span-3 bg-indigo-600 p-5 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
            <div class="relative z-10 text-white">
                <div class="flex items-center space-x-2 mb-2">
                    <i data-lucide="sparkles" class="w-4 h-4 text-indigo-200"></i>
                    <h4 class="text-xs font-black uppercase tracking-wider">AI Operations Insight</h4>
                </div>
                <p id="ai-insight-text" class="text-xs text-indigo-100 leading-relaxed font-medium">Analyzing current registry...</p>
            </div>
            <div class="mt-4 flex items-center justify-between text-white/50 text-[10px] font-black uppercase">
                <span>Model: Gemini Flash</span>
                <span>Active</span>
            </div>
        </div>
    </div>

    <!-- Bottom Breakdown -->
    <div class="grid grid-cols-12 gap-6">
        <div class="col-span-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 class="text-sm font-bold text-slate-700 mb-4 border-b pb-2">Technical Task Distribution</h3>
            <div class="h-64">
                <canvas id="taskDistributionChart"></canvas>
            </div>
        </div>
        <div class="col-span-4 space-y-4">
            <div class="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <p class="text-[10px] font-black uppercase text-emerald-600 tracking-widest mb-1">Total Resolved</p>
                <p class="text-4xl font-black text-emerald-800"><?= $resolved ?></p>
            </div>
            <div class="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <p class="text-[10px] font-black uppercase text-blue-600 tracking-widest mb-1">Active Tasks</p>
                <p class="text-4xl font-black text-blue-800"><?= $total - $resolved ?></p>
            </div>
        </div>
    </div>
</div>

<script>
    // Chart.js Implementations
    const ctxPerf = document.getElementById('performanceChart').getContext('2d');
    new Chart(ctxPerf, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Uptime %',
                data: [98, 97, 99, 98.4, 99.1, 98.8, 99],
                borderColor: '#4F46E5',
                tension: 0.4,
                fill: true,
                backgroundColor: 'rgba(79, 70, 229, 0.1)'
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const ctxTask = document.getElementById('taskDistributionChart').getContext('2d');
    new Chart(ctxTask, {
        type: 'bar',
        data: {
            labels: ['Kirby', 'Montalino', 'Paul'],
            datasets: [{
                label: 'Resolved Tasks',
                data: [12, 19, 3],
                backgroundColor: '#B91C1C'
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
</script>