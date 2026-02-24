const jobs = [
  {
    id: 1,
    company: "Mobile First Corp",
    position: "React Native Developer",
    location: "Calilfornia, USA",
    type: "Full-Time",
    salary: "$130k - $175k",
    status: "NOT APPLIED",
    desc: "Build cross-platform mobile apps using React Native for global clients."
  },
  {
    id: 2,
    company: "CloudNest Technologies",
    position: "Backend Engineer",
    location: "New York, USA",
    type: "Full-Time",
    salary: "$140k - $180k",
    status: "NOT APPLIED",
    desc: "Develop scalable APIs and microservices using Node.js and AWS."
  },
  {
    id: 3,
    company: "PixelForge Studio",
    position: "Frontend Developer",
    location: "San Francisco, USA",
    type: "Hybrid",
    salary: "$120k - $160k",
    status: "NOT APPLIED",
    desc: "Create interactive and responsive web applications using React."
  },
  {
    id: 4,
    company: "DataVision Analytics",
    position: "Data Analyst",
    location: "Chicago, USA",
    type: "Full-Time",
    salary: "$100k - $130k",
    status: "NOT APPLIED",
    desc: "Analyze large datasets and generate business insights."
  },
  {
    id: 5,
    company: "SecureTech Ltd",
    position: "Cyber Security Specialist",
    location: "Remote",
    type: "Contract",
    salary: "$110k - $145k",
    status: "NOT APPLIED",
    desc: "Monitor and protect enterprise systems from cyber threats."
  },
  {
    id: 6,
    company: "InnovateX Solutions",
    position: "UI/UX Designer",
    location: "Austin, USA",
    type: "Full-Time",
    salary: "$95k - $125k",
    status: "NOT APPLIED",
    desc: "Design user-centered digital products and experiences."
  },
  {
    id: 7,
    company: "NextGen Systems",
    position: "DevOps Engineer",
    location: "Seattle, USA",
    type: "Hybrid",
    salary: "$130k - $170k",
    status: "NOT APPLIED",
    desc: "Maintain CI/CD pipelines and cloud infrastructure."
  },
  {
    id: 8,
    company: "BrightAI Labs",
    position: "Machine Learning Engineer",
    location: "Boston, USA",
    type: "Full-Time",
    salary: "$150k - $200k",
    status: "NOT APPLIED",
    desc: "Develop AI models and deploy intelligent systems."
  }
];
const jobList = document.getElementById("jobList");
const buttons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

function renderJobs(data) {
  jobList.innerHTML = "";

  if (data.length === 0) {
    jobList.innerHTML = `
      <div class="bg-white rounded-xl shadow p-16 text-center">
        <div class="text-blue-400 text-5xl mb-4">📄</div>
        <h2 class="text-xl font-semibold text-gray-700">No jobs available</h2>
        <p class="text-gray-400 text-sm mt-2">Check back soon for new job opportunities</p>
      </div>
    `;
    updateStats();
    return;
  }

  data.forEach(job => {
    let badgeColor = "bg-blue-100 text-blue-700";
    if (job.status === "INTERVIEW") badgeColor = "bg-green-100 text-green-700";
    if (job.status === "REJECTED") badgeColor = "bg-red-100 text-red-700";

    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-6 relative";

    card.innerHTML = `
      <button onclick="deleteJob(${job.id})" class="absolute top-4 right-4 text-gray-400 hover:text-red-500">🗑</button>
      <h2 class="text-lg font-semibold">${job.company}</h2>
      <p class="text-gray-500 text-sm mb-2">${job.position}</p>
      <p class="text-sm text-gray-500 mb-2">${job.location} • ${job.salary}</p>
      <span class="px-3 py-1 text-xs rounded-full ${badgeColor}">${job.status}</span>
      <p class="text-gray-600 text-sm mt-3 mb-4">${job.desc}</p>
      <div class="space-x-2">
        <button onclick="updateStatus(${job.id}, 'INTERVIEW')" class="border border-green-600 text-green-500 px-3 py-1 rounded-md hover:bg-green-50">Interview</button>
        <button onclick="updateStatus(${job.id}, 'REJECTED')" class="border border-red-600 text-red-500 px-3 py-1 rounded-md hover:bg-red-50">Rejected</button>
      </div>
    `;
    jobList.appendChild(card);
  });

  updateStats();
}

function updateStatus(id, newStatus) {
  const job = jobs.find(j => j.id === id);
  job.status = newStatus;
  applyFilter(currentFilter);
}

function deleteJob(id) {
  const index = jobs.findIndex(j => j.id === id);
  jobs.splice(index, 1);
  applyFilter(currentFilter);
}

function updateStats() {
  document.getElementById("total").innerText = jobs.length;
  document.getElementById("interview").innerText = jobs.filter(j => j.status === "INTERVIEW").length;
  document.getElementById("rejected").innerText = jobs.filter(j => j.status === "REJECTED").length;
  document.getElementById("jobCount").innerText = jobs.length + " Jobs";
}

buttons.forEach(button => {
  button.addEventListener("click", function () {
    const type = this.dataset.type;
    currentFilter = type;

    buttons.forEach(btn => {
      btn.classList.remove("bg-blue-600", "text-white");
      btn.classList.add("bg-white");
    });

    this.classList.remove("bg-white");
    this.classList.add("bg-blue-600", "text-white");

    applyFilter(type);
  });
});

function applyFilter(type) {
  if (type === "all") {
    renderJobs(jobs);
  } else {
    const filtered = jobs.filter(job => job.status === type.toUpperCase());
    renderJobs(filtered);
  }
}

renderJobs(jobs);