
<?php
// PHP logic to find the next Job Order ID
$currentYear = date('Y');
$yearPrefix = "JO_IE-{$currentYear}-";
$maxNum = 0;

foreach ($_SESSION['pms_records'] as $record) {
    if (strpos($record['jo'], $yearPrefix) === 0) {
        $parts = explode('-', $record['jo']);
        $num = (int)end($parts);
        if ($num > $maxNum) {
            $maxNum = $num;
        }
    }
}

$nextJo = $yearPrefix . str_pad($maxNum + 1, 5, '0', STR_PAD_LEFT);
?>
<div class="h-full w-full flex flex-col bg-slate-50 overflow-hidden">
    <div class="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
        <div>
            <h2 class="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
                <i data-lucide="list-todo" class="w-5 h-5 text-[#B91C1C]"></i>
                Infrastructure Issue Logs (PHP Backend)
            </h2>
            <p class="text-xs text-slate-500 font-medium">Data input for the Technical Database.</p>
        </div>
    </div>

    <div class="flex-1 overflow-y-auto p-6 space-y-6">
        <!-- Input Form -->
        <div class="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
            <div class="bg-[#B91C1C] px-6 py-3 border-b border-red-800">
                <h3 class="text-white text-xs font-black uppercase tracking-widest">New Issue Entry</h3>
            </div>
            <form method="POST" class="p-6">
                <input type="hidden" name="action" value="save">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div class="space-y-1">
                        <label class="text-[10px] font-black uppercase text-slate-400">JO Number (Next Available)</label>
                        <input type="text" name="jo" required value="<?= $nextJo ?>" placeholder="JO_IE-2026-XXXXX" class="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700">
                    </div>
                    <div class="space-y-1">
                        <label class="text-[10px] font-black uppercase text-slate-400">Engineer</label>
                        <select name="engineer" required class="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700">
                            <option value="">Select Personnel...</option>
                            <option>Kirby Sonza</option>
                            <option>Montalino Cello</option>
                            <option>Paul Suberbe</option>
                        </select>
                    </div>
                    <div class="space-y-1">
                        <label class="text-[10px] font-black uppercase text-slate-400">Category</label>
                        <select name="category" required class="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs font-bold text-slate-700">
                            <option value="">Select Category...</option>
                            <option>Server & System</option>
                            <option>Network & Hardware</option>
                            <option>Project Implementation</option>
                        </select>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div class="space-y-1">
                        <label class="text-[10px] font-black uppercase text-slate-400">Description</label>
                        <textarea name="description" rows="3" class="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs text-slate-700"></textarea>
                    </div>
                    <div class="space-y-1">
                        <label class="text-[10px] font-black uppercase text-slate-400">Action Taken</label>
                        <textarea name="actionTaken" rows="3" class="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2 text-xs text-slate-700"></textarea>
                    </div>
                </div>

                <div class="flex items-center justify-between mb-6">
                    <div class="flex gap-4">
                        <label class="text-xs font-bold flex items-center gap-2">
                            <input type="radio" name="status" value="On Progress" checked> On Progress
                        </label>
                        <label class="text-xs font-bold flex items-center gap-2 opacity-50 cursor-not-allowed">
                            <input type="radio" name="status" value="Completed" disabled> Completed (Update Existing)
                        </label>
                    </div>
                    <button type="submit" class="bg-[#B91C1C] text-white px-8 py-2.5 text-xs font-black uppercase rounded shadow-lg">Submit Record</button>
                </div>
            </form>
        </div>

        <!-- Recent Logs (Manage/Delete) -->
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between">
                <h3 className="text-sm font-bold uppercase tracking-tight text-slate-700">Database Active Records</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-wider text-left border-b border-slate-200">
                            <th className="px-6 py-3">JO Number</th>
                            <th className="px-6 py-3">Staff</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <?php foreach($_SESSION['pms_records'] as $r): ?>
                        <tr>
                            <td className="px-6 py-4 font-bold"><?= $r['jo'] ?></td>
                            <td className="px-6 py-4 text-slate-500 font-bold"><?= $r['requestingStaff'] ?></td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 uppercase"><?= $r['status'] ?></span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <form method="POST" onsubmit="return confirm('Delete this log?')">
                                    <input type="hidden" name="action" value="delete">
                                    <input type="hidden" name="jo" value="<?= $r['jo'] ?>">
                                    <button type="submit" class="text-red-600 font-black text-xs hover:underline">DELETE</button>
                                </form>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>
