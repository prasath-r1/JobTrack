import "./Dashboard.css";
import { useState,useEffect , useRef} from "react";

function Dashboard(){
    const[showform,setShowform]=useState(false);
    const[company,setCompany]=useState("")
    const [jobTitle, setJobTitle] = useState("");
    const [editId, setEditId] = useState(null);
    const [filterStatus, setFilterStatus] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [date, setDate] = useState("");
    const formRef = useRef(null);
    useEffect(() => {
  console.log("Selected filter:", filterStatus);
}, [filterStatus]);
useEffect(() => {
  console.log("Search text:", searchTerm);
}, [searchTerm]);

useEffect(() => {
  if (showform && formRef.current) {
    formRef.current.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}, [showform, editId]);

const [applications, setApplications] = useState(() => {
  const savedData = localStorage.getItem("applications");

  return savedData ? JSON.parse(savedData) : [
    {
      id: 1,
      company: "Zoho",
      role: "React Developer",
      status: "Interview",
      date: "20 Nov 2026"
    },
    {
      id: 2,
      company: "Freshworks",
      role: "Frontend Developer",
      status: "Applied",
      date: "18 Nov 2026"
    },
    {
      id: 3,
      company: "wipro",
      role: "UI Developer",
      status: "Offer",
      date: "15 Nov 2026"
    }
  ];
});
useEffect(() => {
  localStorage.setItem(
    "applications",
    JSON.stringify(applications)
  );
}, [applications]);
 const stats = [
  { title: "Total Applications", count: applications.length},
  { title: "Interviews",
     count: applications.filter((app)=>app.status ==="Interview").length },
  { title: "Offers",
     count: applications.filter((app)=>app.status ==="Offer").length },
  { title: "Rejected",
     count: applications.filter((app)=>app.status === "Rejected").length }
];
const filteredApplications = applications.filter((app) => {
  const matchesStatus =
    filterStatus === "All" || app.status === filterStatus;

  const matchesSearch =
    app.company.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesStatus && matchesSearch;
});
function addApplication() {
 if (company.trim() === "" || jobTitle.trim() === "") {
  alert("Please fill all fields");
  return;
}
  const newApplication = {
    id: Date.now(),
    company: company,
    role: jobTitle,
    status: "Applied",
    date: date,
  };

  setApplications([...applications, newApplication]);
    setCompany("");
  setJobTitle("");
  setShowform(false);
  setDate("");
}
function updateStatus(id, newStatus) {
  const updatedApplications = applications.map((app) => {
    if (app.id === id) {
      return { ...app, status: newStatus };
    }

    return app;
  });
  

  setApplications(updatedApplications);
}
function deleteApplication(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (confirmDelete) {
    const updatedApplications = applications.filter(
      (app) => app.id !== id
    );

    setApplications(updatedApplications);
  }
}
function editApplication(id) {
  const application = applications.find((app) => app.id === id);

  setEditId(id);
  setCompany(application.company);
  setJobTitle(application.role);
  setShowform(true);
  setDate(formatDate(application.date));
}
function formatDate(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return "";

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}
function displayDate(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function saveApplication() {
  if (company.trim() === "" || jobTitle.trim() === "") {
    alert("Please fill the form");
    return;
  }

  const updatedApplications = applications.map((app) => {
    if (app.id === editId) {
      return {
        ...app,
        company: company,
        role: jobTitle,
        date: date || app.date
      };
    }

    return app;
  });

  setApplications(updatedApplications);

  setEditId(null);
  setCompany("");
  setJobTitle("");
  setDate("");
  setShowform(false);
}


    return(
        <div className="dashboard">
            <h2>Dashboard</h2>
            <p>Welcome to your Jobtrack Dashboard</p>
            <div className="stats-container">
                {stats.map((value)=>(
                   <div key={value.title} className="stats-card">
                    <h3>{value.title}</h3>
                    <h2>{value.count}</h2>
                    </div> 
                ))}

            </div>
            <div className="applications-section">
              <div className="section-header">
                <h2>Recent Applications</h2>
                <button className="add-btn" onClick={()=>setShowform(true)}>+ Add Application</button>

              </div>

              <div className="applications-list">
                {showform && (
                <div className="application-form" ref={formRef}>

  <div className="form-group">
    <label>Company Name</label>
    <input
      type="text"
      placeholder="Enter company name"
      value={company}
      onChange={(e) => setCompany(e.target.value)}
    />
  </div>

  <div className="form-group">
    <label>Job Title</label>
    <input
      type="text"
      placeholder="Enter job title"
      value={jobTitle}
      onChange={(e) => setJobTitle(e.target.value)}
    />
    <label>Application Date</label>

<input
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>
  </div>

 <button onClick={editId ? saveApplication : addApplication}>
  {editId ? "Save Changes" : "Add Application"}
</button>
<button onClick={() => {
  setShowform(false);
  setEditId(null);
  setCompany("");
  setJobTitle("");
}}>
  Cancel
</button>

</div>
                 )}
                 {/* Status Filter */}
                 <div className="search-filter">
                 <input
  type="text"
  placeholder="Search company name..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
<select
  value={filterStatus}
  onChange={(e) => setFilterStatus(e.target.value)}
>
  {/* Search Applications */}

  <option value="All">All</option>
  <option value="Applied">Applied</option>
  <option value="Interview">Interview</option>
  <option value="Offer">Offer</option>
  <option value="Rejected">Rejected</option>
</select>
</div>


{filteredApplications.length === 0 ? (
  <div className="empty-state">
    <h3>No applications found!</h3>
    <p>Start tracking your job search by adding an application.</p>
  </div>
) : (
  filteredApplications.map((app) => (
           <div key={app.id} className="application-card">

  <div className="card-header">
    <div>
      <h3>{app.company}</h3>
      <p>{app.role}</p>
    </div>

    <span className={`status ${app.status.toLowerCase()}`}>
      {app.status}
    </span>
  </div>

  <div className="card-footer">
   <p>{displayDate(app.date)}</p>

    <div className="card-buttons">
        <button onClick={() => editApplication(app.id)}>
    Edit
  </button>
   

      <button
  className="delete-btn"
  onClick={() => deleteApplication(app.id)}
>
  Delete
</button>
    </div>
  </div>

  <select
   className="status-select"
    value={app.status}
    onChange={(e) => updateStatus(app.id, e.target.value)}
  >
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Offer">Offer</option>
    <option value="Rejected">Rejected</option>
  </select>

</div>
    // Keep your existing application card JSX here
  ))
)}
             

             </div>
            </div>
       

        </div>
    )
}
export default Dashboard;