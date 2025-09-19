const employees = [
  {
    id: 1,
    firstname: "Aarav",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Sales Report",
        description: "Compile and submit Q1 sales report.",
        date: "2025-09-05",
        category: "Reporting",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client Meeting",
        description: "Meet with ABC Corp to finalize project requirements.",
        date: "2025-09-07",
        category: "Meeting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "System Update",
        description: "Update CRM system to the latest version.",
        date: "2025-09-09",
        category: "Technical",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      } 
    ],
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 2,
    firstname: "Ishita",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Presentation",
        description: "Create slides for the annual strategy meeting.",
        date: "2025-09-06",
        category: "Documentation",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Training Session",
        description: "Conduct training for new interns.",
        date: "2025-09-08",
        category: "Training",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Bug Fix",
        description: "Resolve login authentication issue.",
        date: "2025-09-10",
        category: "Technical",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Documentation Review",
        description: "Review project documentation for accuracy.",
        date: "2025-09-12",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ],
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  },
  {
    id: 3,
    firstname: "Vivaan",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Inventory Check",
        description: "Check stock levels for Q3.",
        date: "2025-09-04",
        category: "Operations",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Website Update",
        description: "Update product images on the website.",
        date: "2025-09-06",
        category: "Design",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Security Audit",
        description: "Perform system security checks.",
        date: "2025-09-09",
        category: "Technical",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    }
  },
  {
    id: 4,
    firstname: "Ananya",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Campaign Analysis",
        description: "Analyze the results of the latest marketing campaign.",
        date: "2025-09-05",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Vendor Follow-up",
        description: "Contact vendor about pending supplies.",
        date: "2025-09-08",
        category: "Operations",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team Feedback",
        description: "Collect feedback from the development team.",
        date: "2025-09-10",
        category: "HR",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Prepare Invoice",
        description: "Generate invoice for project XYZ.",
        date: "2025-09-11",
        category: "Finance",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  },
  {
    id: 5,
    firstname: "Rohan",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Client Onboarding",
        description: "Assist new client with onboarding process.",
        date: "2025-09-03",
        category: "Customer Support",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Data Backup",
        description: "Backup all project files to cloud storage.",
        date: "2025-09-06",
        category: "Technical",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Social Media Post",
        description: "Publish scheduled post on LinkedIn.",
        date: "2025-09-07",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Policy Draft",
        description: "Draft new HR policy on remote work.",
        date: "2025-09-09",
        category: "HR",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Weekly Standup",
        description: "Lead weekly standup with project team.",
        date: "2025-09-10",
        category: "Meeting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    }
  }
];

const admin = [
  {
    id: 1,
    email: "admin@me.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return { employees, admin };
};
