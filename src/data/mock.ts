// ============================================================
// SmartBarangay — Rich Mock Data
// ============================================================

export const mockResidents = [
    { id: "R001", fullname: "Maria Santos", address: "123 Rizal St.", contact: "09171234567", birthdate: "1985-03-15", age: 40, civilStatus: "Married", occupation: "Teacher", householdId: "H001", status: "Active", gender: "Female" },
    { id: "R002", fullname: "Juan dela Cruz", address: "45 Mabini Ave.", contact: "09281234567", birthdate: "1990-07-22", age: 35, civilStatus: "Single", occupation: "Driver", householdId: "H001", status: "Active", gender: "Male" },
    { id: "R003", fullname: "Ana Reyes", address: "78 Bonifacio Rd.", contact: "09391234567", birthdate: "1978-11-05", age: 47, civilStatus: "Widowed", occupation: "Vendor", householdId: "H002", status: "Active", gender: "Female" },
    { id: "R004", fullname: "Pedro Bautista", address: "12 Luna St.", contact: "09171112233", birthdate: "2000-01-10", age: 25, civilStatus: "Single", occupation: "Student", householdId: "H003", status: "Active", gender: "Male" },
    { id: "R005", fullname: "Rosa Flores", address: "56 Aguinaldo St.", contact: "09281112233", birthdate: "1965-08-20", age: 60, civilStatus: "Married", occupation: "Housewife", householdId: "H003", status: "Active", gender: "Female" },
    { id: "R006", fullname: "Carlos Mendoza", address: "90 Del Pilar St.", contact: "09391112233", birthdate: "1995-04-30", age: 30, civilStatus: "Single", occupation: "Call Center Agent", householdId: "H002", status: "Active", gender: "Male" },
    { id: "R007", fullname: "Elena Villanueva", address: "33 Quezon Blvd.", contact: "09171223344", birthdate: "1988-12-01", age: 37, civilStatus: "Married", occupation: "Nurse", householdId: "H004", status: "Active", gender: "Female" },
    { id: "R008", fullname: "Roberto Castillo", address: "67 Osmena Ave.", contact: "09281223344", birthdate: "1972-06-14", age: 53, civilStatus: "Separated", occupation: "Carpenter", householdId: "H004", status: "Inactive", gender: "Male" },
    { id: "R009", fullname: "Linda Garcia", address: "21 Marcos St.", contact: "09391223344", birthdate: "1958-09-25", age: 67, civilStatus: "Married", occupation: "Retired", householdId: "H005", status: "Active", gender: "Female" },
    { id: "R010", fullname: "Miguel Torres", address: "44 Aquino St.", contact: "09171334455", birthdate: "2002-02-18", age: 23, civilStatus: "Single", occupation: "Freelancer", householdId: "H005", status: "Active", gender: "Male" },
    { id: "R011", fullname: "Lovely Hernandez", address: "88 Magsaysay Rd.", contact: "09281334455", birthdate: "1993-05-07", age: 32, civilStatus: "Married", occupation: "Accountant", householdId: "H006", status: "Active", gender: "Female" },
    { id: "R012", fullname: "Ferdinand Ramos", address: "15 Corazon St.", contact: "09391334455", birthdate: "1980-10-12", age: 45, civilStatus: "Married", occupation: "Engineer", householdId: "H006", status: "Active", gender: "Male" },
];

export const mockHouseholds = [
    { id: "H001", address: "123 Rizal St.", headOfFamily: "Maria Santos", members: 4, monthlyIncome: 35000 },
    { id: "H002", address: "78 Bonifacio Rd.", headOfFamily: "Ana Reyes", members: 3, monthlyIncome: 18000 },
    { id: "H003", address: "12 Luna St. / 56 Aguinaldo St.", headOfFamily: "Rosa Flores", members: 5, monthlyIncome: 22000 },
    { id: "H004", address: "33 Quezon Blvd.", headOfFamily: "Elena Villanueva", members: 2, monthlyIncome: 55000 },
    { id: "H005", address: "21 Marcos St.", headOfFamily: "Linda Garcia", members: 3, monthlyIncome: 28000 },
    { id: "H006", address: "15 Corazon St. / 88 Magsaysay Rd.", headOfFamily: "Ferdinand Ramos", members: 4, monthlyIncome: 72000 },
];

export const mockServiceRequests = [
    { id: "SR001", residentId: "R001", resident: "Maria Santos", type: "Barangay Clearance", status: "Approved", purpose: "Employment", date: "2026-03-01", approvedBy: "Admin", fee: 100 },
    { id: "SR002", residentId: "R002", resident: "Juan dela Cruz", type: "Certificate of Residency", status: "Pending", purpose: "School Enrollment", date: "2026-03-03", approvedBy: null, fee: 80 },
    { id: "SR003", residentId: "R003", resident: "Ana Reyes", type: "Certificate of Indigency", status: "Processing", purpose: "Hospital Assistance", date: "2026-03-04", approvedBy: null, fee: 0 },
    { id: "SR004", residentId: "R004", resident: "Pedro Bautista", type: "Business Clearance", status: "Approved", purpose: "Online Business", date: "2026-02-28", approvedBy: "Admin", fee: 250 },
    { id: "SR005", residentId: "R005", resident: "Rosa Flores", type: "Barangay Clearance", status: "Rejected", purpose: "Loan Application", date: "2026-02-25", approvedBy: "Admin", fee: 100 },
    { id: "SR006", residentId: "R006", resident: "Carlos Mendoza", type: "Certificate of Residency", status: "Approved", purpose: "Travel Abroad", date: "2026-03-05", approvedBy: "Admin", fee: 80 },
    { id: "SR007", residentId: "R007", resident: "Elena Villanueva", type: "Barangay Clearance", status: "Pending", purpose: "Employment", date: "2026-03-06", approvedBy: null, fee: 100 },
    { id: "SR008", residentId: "R009", resident: "Linda Garcia", type: "Certificate of Indigency", status: "Approved", purpose: "Senior Citizen Benefit", date: "2026-03-02", approvedBy: "Admin", fee: 0 },
];

export const mockIncidents = [
    { id: "I001", residentId: "R002", reporter: "Juan dela Cruz", type: "Noise Complaint", description: "Loud music past midnight from neighboring house.", status: "Open", date: "2026-03-01", adminNotes: "", severity: "Low" },
    { id: "I002", residentId: "R003", reporter: "Ana Reyes", type: "Dispute", description: "Land boundary dispute with neighbor.", status: "Under Investigation", date: "2026-02-28", adminNotes: "Scheduled mediation on March 10.", severity: "Medium" },
    { id: "I003", residentId: "R004", reporter: "Pedro Bautista", type: "Safety Incident", description: "Broken streetlight causing accidents near Luna St.", status: "Resolved", date: "2026-02-20", adminNotes: "Streetlight repaired on Feb 25.", severity: "High" },
    { id: "I004", residentId: "R006", reporter: "Carlos Mendoza", type: "Complaint", description: "Illegal dumping of trash near the creek.", status: "Open", date: "2026-03-05", adminNotes: "", severity: "Medium" },
    { id: "I005", residentId: "R008", reporter: "Roberto Castillo", type: "Dispute", description: "Altercation between neighbors over parking space.", status: "Under Investigation", date: "2026-03-06", adminNotes: "Both parties summoned for hearing.", severity: "Low" },
];

export const mockFinances = [
    { id: "F001", type: "Income", category: "Taxes/Fees", description: "Business permit fees", amount: 15000, date: "2026-03-01" },
    { id: "F002", type: "Income", category: "National Fund", description: "BIR IRA Allotment", amount: 250000, date: "2026-03-01" },
    { id: "F003", type: "Expense", category: "Personnel", description: "Staff salaries - March", amount: 120000, date: "2026-03-05" },
    { id: "F004", type: "Expense", category: "Infrastructure", description: "Road repair materials", amount: 45000, date: "2026-03-02" },
    { id: "F005", type: "Income", category: "Taxes/Fees", description: "Barangay clearance fees", amount: 3500, date: "2026-03-06" },
    { id: "F006", type: "Expense", category: "Health", description: "Medical mission supplies", amount: 18000, date: "2026-02-28" },
    { id: "F007", type: "Income", category: "Donations", description: "Corporate donation - ABC Corp", amount: 50000, date: "2026-02-25" },
    { id: "F008", type: "Expense", category: "Livelihood", description: "Training materials - skills program", amount: 12000, date: "2026-02-22" },
];

export const mockInventory = [
    { id: "INV001", name: "Plastic Chairs", category: "Furniture", quantity: 150, condition: "Good", assignedTo: "Barangay Hall", lastUpdated: "2026-02-01" },
    { id: "INV002", name: "Foldable Tables", category: "Furniture", quantity: 30, condition: "Good", assignedTo: "Barangay Hall", lastUpdated: "2026-02-01" },
    { id: "INV003", name: "Generator (5kVA)", category: "Equipment", quantity: 2, condition: "Good", assignedTo: "Disaster Response", lastUpdated: "2026-01-15" },
    { id: "INV004", name: "Megaphone", category: "Equipment", quantity: 5, condition: "Fair", assignedTo: "Peacekeeping", lastUpdated: "2026-01-20" },
    { id: "INV005", name: "First Aid Kits", category: "Medical", quantity: 20, condition: "Good", assignedTo: "Health Center", lastUpdated: "2026-03-01" },
    { id: "INV006", name: "Relief Goods (Bags)", category: "Relief", quantity: 500, condition: "Good", assignedTo: "Disaster Relief", lastUpdated: "2026-03-05" },
    { id: "INV007", name: "Desktop Computers", category: "Electronics", quantity: 8, condition: "Good", assignedTo: "Barangay Hall", lastUpdated: "2025-12-01" },
    { id: "INV008", name: "CCTV Camera", category: "Security", quantity: 12, condition: "Fair", assignedTo: "Public Areas", lastUpdated: "2026-01-10" },
];

export const mockProjects = [
    { id: "P001", name: "Road Concreting - Rizal St.", status: "In Progress", budget: 500000, spent: 280000, startDate: "2026-01-15", endDate: "2026-04-15", assignedOfficials: ["Kagawad Santos", "Kagawad Cruz"], phase: "Construction" },
    { id: "P002", name: "Community Health Center Renovation", status: "Planning", budget: 300000, spent: 15000, startDate: "2026-03-01", endDate: "2026-06-30", assignedOfficials: ["Kagawad Reyes"], phase: "Design" },
    { id: "P003", name: "Solar Streetlight Installation", status: "Completed", budget: 120000, spent: 118500, startDate: "2025-11-01", endDate: "2026-01-31", assignedOfficials: ["Kagawad Bautista", "Kagawad Flores"], phase: "Done" },
    { id: "P004", name: "Tree Planting Program", status: "In Progress", budget: 25000, spent: 8000, startDate: "2026-02-01", endDate: "2026-12-31", assignedOfficials: ["Kagawad Mendoza"], phase: "Implementation" },
    { id: "P005", name: "Youth Skills Training Center", status: "Planning", budget: 200000, spent: 0, startDate: "2026-04-01", endDate: "2026-09-30", assignedOfficials: ["Kagawad Villanueva"], phase: "Procurement" },
];

export const mockAnnouncements = [
    { id: "A001", title: "Medical Mission — March 15, 2026", body: "Free medical check-up, medicines, and dental services for all residents. Bring your barangay ID.", type: "Event", date: "2026-03-06", urgent: false, audience: "All" },
    { id: "A002", title: "⚠️ Scheduled Water Interruption", body: "Water service will be interrupted on March 8, 2026 from 8AM to 5PM for pipeline maintenance.", type: "Alert", date: "2026-03-05", urgent: true, audience: "All" },
    { id: "A003", title: "Barangay Assembly Meeting", body: "All residents are invited to the quarterly barangay assembly on March 20, 2026 at 2PM, Barangay Hall.", type: "Event", date: "2026-03-04", urgent: false, audience: "All" },
    { id: "A004", title: "Relief Goods Distribution", body: "Relief goods distribution for qualified households. Please bring your barangay ID and present documentation.", type: "Announcement", date: "2026-03-03", urgent: false, audience: "Qualified" },
    { id: "A005", title: "Senior Citizen Pension — Claim Schedule", body: "Senior citizens may claim their pension at the barangay hall. Schedule: March 10-12, 8AM-4PM.", type: "Announcement", date: "2026-03-02", urgent: false, audience: "Senior" },
];

export const mockBarangays = [
    { id: "B001", name: "Barangay Sto. Niño", municipality: "Quezon City", province: "Metro Manila", captain: "Hon. Ramon Dela Vega", population: 4521, established: "1953" },
    { id: "B002", name: "Barangay Pinyahan", municipality: "Quezon City", province: "Metro Manila", captain: "Hon. Cynthia Macaraeg", population: 3218, established: "1961" },
    { id: "B003", name: "Barangay Batasan Hills", municipality: "Quezon City", province: "Metro Manila", captain: "Hon. Eduardo Ramos", population: 8904, established: "1945" },
    { id: "B004", name: "Barangay Commonwealth", municipality: "Quezon City", province: "Metro Manila", captain: "Hon. Susan Velasco", population: 12300, established: "1978" },
    { id: "B005", name: "Barangay Holy Spirit", municipality: "Quezon City", province: "Metro Manila", captain: "Hon. Ernesto Cruz", population: 6789, established: "1967" },
];

export const mockChartData = {
    populationByMonth: [
        { month: "Oct", population: 4420 },
        { month: "Nov", population: 4453 },
        { month: "Dec", population: 4471 },
        { month: "Jan", population: 4491 },
        { month: "Feb", population: 4508 },
        { month: "Mar", population: 4521 },
    ],
    requestsByMonth: [
        { month: "Oct", clearance: 42, residency: 28, indigency: 15, business: 9 },
        { month: "Nov", clearance: 55, residency: 31, indigency: 18, business: 12 },
        { month: "Dec", clearance: 38, residency: 22, indigency: 25, business: 6 },
        { month: "Jan", clearance: 61, residency: 40, indigency: 20, business: 14 },
        { month: "Feb", clearance: 72, residency: 45, indigency: 22, business: 18 },
        { month: "Mar", clearance: 48, residency: 32, indigency: 14, business: 11 },
    ],
    incidentsByType: [
        { type: "Noise Complaint", count: 18 },
        { type: "Dispute", count: 12 },
        { type: "Safety", count: 8 },
        { type: "Complaint", count: 22 },
        { type: "Vandalism", count: 5 },
    ],
    financialByMonth: [
        { month: "Oct", income: 280000, expense: 195000 },
        { month: "Nov", income: 310000, expense: 220000 },
        { month: "Dec", income: 350000, expense: 290000 },
        { month: "Jan", income: 295000, expense: 180000 },
        { month: "Feb", income: 320000, expense: 210000 },
        { month: "Mar", income: 318500, expense: 195000 },
    ],
    genderDistribution: [
        { name: "Male", value: 2230 },
        { name: "Female", value: 2291 },
    ],
    ageDistribution: [
        { group: "0-17", count: 820 },
        { group: "18-30", count: 1050 },
        { group: "31-45", count: 1230 },
        { group: "46-60", count: 890 },
        { group: "60+", count: 531 },
    ],
};

export const mockDashboardStats = {
    totalResidents: 4521,
    totalHouseholds: 1234,
    pendingRequests: 14,
    resolvedIncidents: 89,
    monthlyRevenue: 318500,
    activeProjects: 3,
    totalAnnouncements: 12,
    satisfactionRate: 94.2,
};

export const mockUsers = [
    { id: "U001", name: "System Administrator", email: "superadmin@smartbarangay.gov.ph", role: "superadmin", barangay: null, status: "Active" },
    { id: "U002", name: "Brgy. Captain Ramon Dela Vega", email: "admin@brgy-stonino.gov.ph", role: "admin", barangay: "Barangay Sto. Niño", status: "Active" },
    { id: "U003", name: "Maria Santos", email: "maria.santos@resident.gov.ph", role: "resident", barangay: "Barangay Sto. Niño", status: "Active" },
];

export type Resident = typeof mockResidents[0];
export type ServiceRequest = typeof mockServiceRequests[0];
export type Incident = typeof mockIncidents[0];
export type Finance = typeof mockFinances[0];
export type Inventory = typeof mockInventory[0];
export type Project = typeof mockProjects[0];
export type Announcement = typeof mockAnnouncements[0];
export type Barangay = typeof mockBarangays[0];
