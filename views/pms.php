<?php
$records = $_SESSION['pms_records'];
$totalResolved = count(array_filter($records, fn($r) => $r['status'] === 'Resolved'));
$totalOnProgress = count(array_filter($records, fn($r) => $r['status'] === 'On Progress'));
$totalOnHold = count(array_filter($records, fn($r) => $r['status'] === 'On Hold'));
?>
<div class="h-full w-full flex flex-col bg-[#D1D5DB] overflow-hidden">
    <div class="bg-[#D1D5DB] px-4 py-2 flex items-center border-b border-gray-400 shrink-0">
        <h2 class="text-sm font-bold text-gray-700 tracking-wide uppercase">Infrastructure Technical Database (PHP SSR)</h2>
    </div>

    <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <!-- Summary Stats -->
        <div class="flex flex-wrap gap-6 items-start">
            <div class="bg-white border border-gray-300 rounded shadow-sm w-48 overflow-hidden">
                <div class="bg-[#B91C1C] text-white text-[10px] font-black py-1 px-2 text-center uppercase">Resolved Issues</div>
                <div class="p-6 text-center">
                    <p class="text-4xl font-black text-slate-900"><?= $totalResolved ?></p>
                </div>
            </div>
            
            <div class="bg-white border border-gray-300 rounded shadow-sm flex-1 min-w-[300px] overflow-hidden">
                <table class="w-full text-[11px]">
                    <thead>
                        <tr class="bg-[#B91C1C] text-white font-black uppercase">
                            <th class="py-2 px-3 text-left">Category</th>
                            <th class="py-2 px-3 text-center">On Progress</th>
                            <th class="py-2 px-3 text-center">On Hold</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        <tr class="bg-indigo-50/50">
                            <td class="py-1.5 px-3 font-black text-indigo-900">Infrastructure Support</td>
                            <td class="text-center font-bold text-slate-800"><?= $totalOnProgress ?></td>
                            <td class="text-center font-bold text-slate-800"><?= $totalOnHold ?></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- The Big Table -->
        <div class="bg-white border border-gray-300 rounded shadow-md overflow-hidden flex flex-col">
            <div class="bg-[#B91C1C] text-white text-[11px] font-black py-2 px-4 uppercase text-center border-b border-gray-400 tracking-widest">
                Technical Registry Log
            </div>
            <div class="w-full overflow-x-auto pms-table-container">
                <table class="text-[11px] min-w-[2200px] border-collapse">
                    <thead>
                        <tr class="bg-[#B91C1C] text-white divide-x divide-white/20 font-black">
                            <th class="py-3 px-4 text-left uppercase sticky left-0 bg-[#B91C1C] z-20 shadow-[2px_0_5px_rgba(0,0,0,0.1)]">JO Number</th>
                            <th class="py-3 px-3 text-left uppercase">Engineer</th>
                            <th class="py-3 px-3 text-left uppercase">Category</th>
                            <th class="py-3 px-3 text-left uppercase">Staff</th>
                            <th class="py-3 px-4 text-left uppercase">Problem Description</th>
                            <th class="py-3 px-4 text-left uppercase">Action Taken</th>
                            <th class="py-3 px-3 text-center uppercase">Status</th>
                            <th class="py-3 px-3 text-left uppercase">Resolved Date</th>
                            <th class="py-3 px-3 text-left uppercase">Turnaround</th>
                            <th class="py-3 px-3 text-left uppercase">Rating</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        <?php foreach($records as $r): ?>
                        <tr class="hover:bg-slate-50 group">
                            <td class="py-2.5 px-4 font-black text-indigo-900 sticky left-0 bg-white group-hover:bg-slate-50 z-10"><?= htmlspecialchars($r['jo']) ?></td>
                            <td class="py-2.5 px-3 text-slate-800 font-medium"><?= htmlspecialchars($r['engineer']) ?></td>
                            <td class="py-2.5 px-3 text-slate-700"><?= htmlspecialchars($r['category']) ?></td>
                            <td class="py-2.5 px-3 text-slate-800 font-bold"><?= htmlspecialchars($r['requestingStaff']) ?></td>
                            <td class="py-2.5 px-4 text-slate-900 leading-relaxed max-w-sm"><?= htmlspecialchars($r['description']) ?></td>
                            <td class="py-2.5 px-4 text-slate-900 leading-relaxed"><?= htmlspecialchars($r['actionTaken']) ?></td>
                            <td class="py-2.5 px-3 text-center">
                                <span class="px-2 py-0.5 rounded font-black text-[10px] uppercase border <?= $r['status'] === 'Resolved' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-blue-50 text-blue-800 border-blue-200' ?>">
                                    <?= $r['status'] ?>
                                </span>
                            </td>
                            <td class="py-2.5 px-3 text-slate-800 font-bold"><?= $r['dateResolved'] ?></td>
                            <td class="py-2.5 px-3 text-slate-700 font-black"><?= $r['turnaroundTime'] ?></td>
                            <td class="py-2.5 px-3 text-orange-600 font-black"><?= $r['rating'] ?></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    <div class="bg-[#B91C1C] h-1 shrink-0"></div>
</div>