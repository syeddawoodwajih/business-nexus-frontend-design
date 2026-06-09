// --- APPLICATION STATE ARRAY VALUES ---
let dynamicMeetings = [
    { id: 201, title: "TechWave Round Valuation Alignment", founder: "Sarah Johnson", date: "2026-06-12", stage: "Pending" },
    { id: 202, title: "GreenLife Technical Architecture Sync", founder: "David Chen", date: "2026-06-18", stage: "Confirmed" }
];

// --- AUTH LOGIC SIMULATION FLOWS ---
function handleLogin() {
    document.getElementById('view-signin').classList.add('hidden');
    document.getElementById('view-dashboard-layout').classList.remove('hidden');
    renderMeetingsEngine();
    lucide.createIcons(); // Initialize Vector Icon Engine inside template context
}

function handleLogout() {
    document.getElementById('view-dashboard-layout').classList.add('hidden');
    document.getElementById('view-signin').classList.remove('hidden');
    setTimeout(() => { lucide.createIcons(); }, 50);
}

// --- APP CORE NAVIGATION MANAGER ---
function switchSection(targetSectionId) {
    document.getElementById('notifications-dropdown').classList.add('hidden');

    document.querySelectorAll('.section-view').forEach(viewElement => {
        viewElement.classList.add('hidden');
    });

    document.getElementById(`sec-${targetSectionId}`).classList.remove('hidden');

    // Sidebar button reset pipelines
    document.querySelectorAll('.side-btn').forEach(btn => {
        btn.className = "side-btn w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50";
    });

    const relatedSidebarBtn = document.getElementById(`side-${targetSectionId}`);
    if (relatedSidebarBtn) {
        relatedSidebarBtn.className = "side-btn w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold bg-blue-50 text-blue-600";
    }

    document.querySelectorAll('.header-nav-btn').forEach(lnk => {
        lnk.classList.remove('text-blue-600');
        lnk.classList.add('text-gray-500', 'hover:text-blue-600');
    });
    
    // Refresh vectors rendering maps dynamically
    lucide.createIcons();
}

function toggleNotifications() {
    const dropdownMenuPanel = document.getElementById('notifications-dropdown');
    dropdownMenuPanel.classList.toggle('hidden');
    lucide.createIcons();
}

// --- NEW TASK MILESTONES ACTIONS ENGAGEMENT ---
function renderMeetingsEngine() {
    const targetBox = document.getElementById('meetings-box-nodes');
    if (!targetBox) return;
    targetBox.innerHTML = '';

    dynamicMeetings.forEach(meeting => {
        const structuralLayout = `
            <div class="p-3 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs shadow-sm">
                <div>
                    <h5 class="font-bold text-gray-900">${meeting.title}</h5>
                    <p class="text-gray-400 text-[11px]">Founder: ${meeting.founder} | 📅 ${meeting.date}</p>
                </div>
                <div class="flex gap-1.5 self-end sm:self-center">
                    ${meeting.stage === 'Pending' ? `
                        <button onclick="handleMeetingStageAction(${meeting.id}, 'Confirmed')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-2.5 py-1 rounded shadow-sm text-[10px]">Accept</button>
                        <button onclick="handleMeetingStageAction(${meeting.id}, 'Declined')" class="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-2.5 py-1 rounded text-[10px]">Decline</button>
                    ` : `
                        <span class="px-2.5 py-0.5 rounded-full font-bold text-[10px] ${meeting.stage === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${meeting.stage}</span>
                    `}
                </div>
            </div>
        `;
        targetBox.insertAdjacentHTML('beforeend', structuralLayout);
    });
}

function handleMeetingStageAction(targetId, updatedCalculatedStage) {
    dynamicMeetings = dynamicMeetings.map(item => item.id === targetId ? { ...item, stage: updatedCalculatedStage } : item);
    renderMeetingsEngine();
}

function handleSignaturePreview() {
    const rawValString = document.getElementById('signer-input-field').value;
    const functionalActionBtn = document.getElementById('esign-btn');
    if (rawValString.trim().length > 0) {
        functionalActionBtn.removeAttribute('disabled');
    } else {
        functionalActionBtn.setAttribute('disabled', 'true');
    }
}

function confirmDigitalSignature() {
    const signedValue = document.getElementById('signer-input-field').value;
    
    document.getElementById('doc-state-badge').className = "text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold px-2 py-0.5 rounded-full";
    document.getElementById('doc-state-badge').innerText = "Signed";
    
    document.getElementById('signed-block-box').classList.remove('hidden');
    document.getElementById('signed-font-target').innerText = `${signedValue}`;
    
    document.getElementById('signer-input-field').setAttribute('disabled', 'true');
    document.getElementById('esign-btn').setAttribute('disabled', 'true');
    document.getElementById('esign-btn').innerText = "🔒 Document Node Executed";
}

// Initial Configuration Loader Hooks
document.addEventListener("DOMContentLoaded", () => {
    renderMeetingsEngine();
    lucide.createIcons(); // Global Vector initial parsing run
});