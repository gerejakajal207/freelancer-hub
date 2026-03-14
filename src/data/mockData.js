export const CLIENTS = [
  { id: 1, name: "Meridian Studio",  email: "hello@meridian.co",  phone: "+1 415 555 0101",  location: "San Francisco, US", projects: 4, totalBilled: 14200, status: "active",   initials: "MS", hue: 160 },
  { id: 2, name: "Volta Digital",    email: "work@volta.io",       phone: "+44 20 7946 0102", location: "London, UK",        projects: 2, totalBilled: 8750,  status: "active",   initials: "VD", hue: 220 },
  { id: 3, name: "Pebble & Co.",     email: "hi@pebble.studio",    phone: "+91 98765 43210",  location: "Bangalore, IN",     projects: 6, totalBilled: 21000, status: "active",   initials: "PC", hue: 38  },
  { id: 4, name: "Frost Creative",   email: "team@frostcr.com",    phone: "+61 2 9876 5432",  location: "Sydney, AU",        projects: 1, totalBilled: 3200,  status: "inactive", initials: "FC", hue: 200 },
  { id: 5, name: "Arlo & Partners",  email: "arlo@partners.com",   phone: "+1 212 555 0202",  location: "New York, US",      projects: 3, totalBilled: 9600,  status: "active",   initials: "AP", hue: 280 },
];

export const PROJECTS = [
  { id: 1, name: "Brand System Refresh",  client: "Meridian Studio", status: "active", budget: 5000,  spent: 3200, dueDate: "Mar 28", priority: "high" },
  { id: 2, name: "Commerce Platform",     client: "Volta Digital",   status: "review", budget: 12000, spent: 9800, dueDate: "Apr 10", priority: "high" },
  { id: 3, name: "Analytics Dashboard",   client: "Pebble & Co.",    status: "active", budget: 4500,  spent: 1200, dueDate: "Apr 25", priority: "mid"  },
  { id: 4, name: "Mobile App Interface",  client: "Arlo & Partners", status: "lead",   budget: 8000,  spent: 0,    dueDate: "May 1",  priority: "low"  },
  { id: 5, name: "Content Strategy Q2",   client: "Meridian Studio", status: "done",   budget: 2000,  spent: 2000, dueDate: "Mar 1",  priority: "low"  },
  { id: 6, name: "SEO & Performance",     client: "Frost Creative",  status: "done",   budget: 1500,  spent: 1500, dueDate: "Feb 15", priority: "low"  },
];

export const INVOICES = [
  { id: "INV-024", client: "Meridian Studio", amount: 3200, issued: "Mar 1",  due: "Mar 15", status: "overdue", items: [{ desc: "Brand Design — Phase 1", qty: 1, rate: 3200 }] },
  { id: "INV-025", client: "Volta Digital",   amount: 6000, issued: "Mar 5",  due: "Mar 20", status: "sent",    items: [{ desc: "Commerce Dev Sprint 1",  qty: 1, rate: 6000 }] },
  { id: "INV-026", client: "Pebble & Co.",    amount: 1800, issued: "Mar 8",  due: "Mar 30", status: "draft",   items: [{ desc: "Dashboard Design",       qty: 1, rate: 1800 }] },
  { id: "INV-022", client: "Arlo & Partners", amount: 4800, issued: "Feb 20", due: "Mar 5",  status: "paid",    items: [{ desc: "Consulting — 24 hrs",    qty: 24, rate: 200 }] },
  { id: "INV-020", client: "Pebble & Co.",    amount: 2400, issued: "Feb 10", due: "Feb 25", status: "paid",    items: [{ desc: "UI Kit Development",     qty: 1, rate: 2400 }] },
];

export const PAYMENTS = [
  { id: 1, client: "Arlo & Partners", invoice: "INV-022", amount: 4800, date: "Mar 5",  method: "Bank Transfer" },
  { id: 2, client: "Pebble & Co.",    invoice: "INV-020", amount: 2400, date: "Feb 25", method: "PayPal"        },
  { id: 3, client: "Meridian Studio", invoice: "INV-017", amount: 3000, date: "Feb 10", method: "Stripe"        },
  { id: 4, client: "Volta Digital",   invoice: "INV-014", amount: 5500, date: "Jan 30", method: "Bank Transfer" },
];

export const MONTHLY_REVENUE = [
  { month: "Oct", value: 4200 },
  { month: "Nov", value: 6800 },
  { month: "Dec", value: 5100 },
  { month: "Jan", value: 8400 },
  { month: "Feb", value: 11200 },
  { month: "Mar", value: 7600 },
];

export const TIME_LOGS = [
  { id: 1, project: "Brand System Refresh", task: "Logo exploration",  hours: 3.5, date: "Today",     billable: true  },
  { id: 2, project: "Commerce Platform",    task: "API integration",   hours: 5,   date: "Today",     billable: true  },
  { id: 3, project: "Analytics Dashboard",  task: "Wireframes",        hours: 2,   date: "Yesterday", billable: true  },
  { id: 4, project: "Brand System Refresh", task: "Client call",       hours: 1,   date: "Yesterday", billable: false },
];
