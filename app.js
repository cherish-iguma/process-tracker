// Toggle between dashboards
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

// ================== ADMIN ==================
document.getElementById("create-job").addEventListener("submit", function(e) {
  e.preventDefault();
  const jobName = document.getElementById("jobName").value;
  const jobCategory = document.getElementById("jobCategory").value;
  
  const jobList = document.getElementById("job-list");
  const jobItem = document.createElement("p");
  jobItem.textContent = `Job: ${jobName} (Category: ${jobCategory})`;
  jobList.appendChild(jobItem);

  document.getElementById("jobName").value = "";
  document.getElementById("jobCategory").value = "";
});

// ================== SUPERVISOR ==================
document.getElementById("create-usecase").addEventListener("submit", function(e) {
  e.preventDefault();
  const clientName = document.getElementById("clientName").value;
  const clientEmail = document.getElementById("clientEmail").value;

  const usecaseList = document.getElementById("usecase-list");
  const usecaseItem = document.createElement("p");
  usecaseItem.textContent = `Use Case created for ${clientName} (${clientEmail})`;
  usecaseList.appendChild(usecaseItem);

  document.getElementById("clientName").value = "";
  document.getElementById("clientEmail").value = "";
  document.getElementById("clientPhone").value = "";
});

// ================== CLIENT FEEDBACK ==================
document.getElementById("client-feedback").addEventListener("submit", function(e) {
  e.preventDefault();
  const rating = document.getElementById("clientRating").value;
  const feedback = document.getElementById("clientFeedback").value;

  alert(`Feedback submitted! Rating: ${rating}, Comment: ${feedback}`);

  document.getElementById("clientRating").value = "";
  document.getElementById("clientFeedback").value = "";
});

// ================== SAMPLE HANDLER TASK ==================
const taskList = document.getElementById("task-list");
const sampleTask = document.createElement("li");
sampleTask.textContent = "Review Inter-Faculty Transfer request (Due in 2 days)";
taskList.appendChild(sampleTask);
