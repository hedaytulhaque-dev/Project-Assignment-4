let jobData = [
    { id: 101, company: "Mobile First Corp", role: "React Native Developer", area: "Remote", time: "Full-time", pay: "$130,000 - $175,000", info: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.", state: "all" },
    { id: 102, company: "WebFlow Agency", role: "Web Designer & Developer", area: "Los Angeles, CA", time: "Part-time", pay: "$80,000 - $120,000", info: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.", state: "all" },
    { id: 103, company: "DataViz Solutions", role: "Data Visualization Specialist", area: "Boston, MA", time: "Full-time", pay: "$125,000 - $165,000", info: "Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.", state: "all" },
    { id: 104, company: "CloudFirst Inc", role: "Backend Developer", area: "Seattle, WA", time: "Full-time", pay: "$140,000 - $190,000", info: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.", state: "all" },
    { id: 105, company: "Innovation Labs", role: "UI/UX Engineer", area: "Austin, TX", time: "Full-time", pay: "$110,000 - $150,000", info: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.", state: "all" },
    { id: 106, company: "MegaCorp Solutions", role: "JavaScript Developer", area: "New York, NY", time: "Full-time", pay: "$130,000 - $170,000", info: "Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.", state: "all" },
    { id: 107, company: "StartupXYZ", role: "Full Stack Engineer", area: "Remote", time: "Full-time", pay: "$120,000 - $160,000", info: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.", state: "all" },
    { id: 108, company: "TechCorp Industries", role: "Senior Frontend Developer", area: "San Francisco, CA", time: "Full-time", pay: "$130,000 - $175,000", info: "We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.", state: "all" }
];

let activeCategory = "all";

function renderUI() {
    const display = document.getElementById("display-area");
    display.innerHTML = "";

    const filtered = jobData.filter(item => activeCategory === "all" ? true : item.state === activeCategory);

    const totalInList = jobData.length;
    const counterElement = document.getElementById("top-counter");

    if (activeCategory === "all") {
        counterElement.innerText = `${filtered.length} jobs`;
    } else {
        counterElement.innerText = filtered.length > 0
            ? `${filtered.length} of ${totalInList} jobs`
            : "0 jobs";
    }

    if (filtered.length === 0) {
        display.innerHTML = `
            <div class="empty-view">
                <img src="images/jobs.png" alt="Icon">
                <h3>No jobs available</h3>
                <p>Check back soon for new job opportunities</p>
            </div>`;
    } else {
        filtered.forEach(job => {
            let borderClass = "";
            let statusLabel = "NOT APPLIED";
            if (job.state === "interview") { borderClass = "card-interview"; statusLabel = "INTERVIEW"; }
            if (job.state === "rejected") { borderClass = "card-rejected"; statusLabel = "REJECTED"; }

            display.innerHTML += `
                <div class="job-card ${borderClass}">
                    <span class="delete-icon" onclick="removeJob(${job.id})">🗑</span>
                    <h3>${job.company}</h3>
                    <p style="font-weight:bold; color:#34495e">${job.role}</p>
                    <p class="job-info">${job.area} • ${job.time} • ${job.pay}</p>
                    <div class="status-badge">${statusLabel}</div>
                    <p style="font-size:14px; margin-bottom:15px; line-height:1.5;">${job.info}</p>
                    <div class="btn-group">
                        <button class="int-btn ${job.state === 'interview' ? 'active' : ''}" onclick="updateJob(${job.id}, 'interview')">Interview</button>
                        <button class="rej-btn ${job.state === 'rejected' ? 'active' : ''}" onclick="updateJob(${job.id}, 'rejected')">Rejected</button>
                    </div>
                </div>`;
        });
    }
    refreshStats();
}

function updateJob(id, newState) {
    const target = jobData.find(j => j.id === id);
    target.state = (target.state === newState) ? "all" : newState;
    renderUI();
}

function removeJob(id) {
    jobData = jobData.filter(j => j.id !== id);
    renderUI();
}

function changeTab(cat, btn) {
    activeCategory = cat;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderUI();
}

function refreshStats() {
    document.getElementById("total-val").innerText = jobData.length;
    document.getElementById("interview-val").innerText = jobData.filter(j => j.state === 'interview').length;
    document.getElementById("rejected-val").innerText = jobData.filter(j => j.state === 'rejected').length;
}

renderUI();