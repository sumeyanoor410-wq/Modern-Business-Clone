/**
 * Simulated Database built on Browser LocalStorage
 */

const DB_KEY = 'modern_business_db';

const getDb = () => {
  const db = localStorage.getItem(DB_KEY);
  if (db) return JSON.parse(db);
  // Default fresh DB structure
  return {
    contactInquiries: [],
    serviceRequests: [],
    suiteRequests: []
  };
};

const saveDb = (db) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// Simulated Network Delay
const delay = (ms = 800) => new Promise(res => setTimeout(res, ms));

export const api = {
  // --------- CONTACT INQUIRIES ----------
  async createContact(data) {
    await delay();
    const db = getDb();
    const newEntry = { id: Date.now().toString(), status: 'Unread', date: new Date().toISOString(), ...data };
    db.contactInquiries.push(newEntry);
    saveDb(db);
    return { success: true };
  },
  async getContacts() {
    await delay(300);
    return getDb().contactInquiries.sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  async updateContactStatus(id, newStatus) {
    await delay(300);
    const db = getDb();
    db.contactInquiries = db.contactInquiries.map(c => c.id === id ? { ...c, status: newStatus } : c);
    saveDb(db);
    return { success: true };
  },
  async deleteContact(id) {
    await delay(300);
    const db = getDb();
    db.contactInquiries = db.contactInquiries.filter(c => c.id !== id);
    saveDb(db);
  },

  // --------- SERVICE REQUESTS ----------
  async createServiceRequest(data) {
    await delay(1000);
    const db = getDb();
    const newEntry = { id: Date.now().toString(), status: 'Pending', date: new Date().toISOString(), ...data };
    db.serviceRequests.push(newEntry);
    saveDb(db);
    return { success: true };
  },
  async getServiceRequests() {
    await delay(300);
    return getDb().serviceRequests.sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  async updateServiceStatus(id, newStatus) {
    await delay(300);
    const db = getDb();
    db.serviceRequests = db.serviceRequests.map(s => s.id === id ? { ...s, status: newStatus } : s);
    saveDb(db);
    return { success: true };
  },
  async deleteServiceRequest(id) {
    await delay(300);
    const db = getDb();
    db.serviceRequests = db.serviceRequests.filter(s => s.id !== id);
    saveDb(db);
  },

  // --------- SUITE (GET STARTED) REQUESTS ----------
  async createSuiteRequest(data) {
    await delay(1200);
    const db = getDb();
    const newEntry = { id: Date.now().toString(), status: 'Needs Review', date: new Date().toISOString(), ...data };
    db.suiteRequests.push(newEntry);
    saveDb(db);
    return { success: true };
  },
  async getSuiteRequests() {
    await delay(300);
    return getDb().suiteRequests.sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  async updateSuiteStatus(id, newStatus) {
    await delay(300);
    const db = getDb();
    db.suiteRequests = db.suiteRequests.map(s => s.id === id ? { ...s, status: newStatus } : s);
    saveDb(db);
    return { success: true };
  },
  async deleteSuiteRequest(id) {
    await delay(300);
    const db = getDb();
    db.suiteRequests = db.suiteRequests.filter(s => s.id !== id);
    saveDb(db);
  },

  // --------- NEWSLETTER ----------
  async subscribeNewsletter(data) {
    await delay(500);
    const db = getDb();
    if (!db.newsletters) db.newsletters = [];
    db.newsletters.push({ id: Date.now().toString(), status: 'Active', date: new Date().toISOString(), ...data });
    saveDb(db);
    return { success: true };
  },
  async getNewsletters() {
    await delay(300);
    const db = getDb();
    return (db.newsletters || []).sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  async updateNewsletterStatus(id, newStatus) {
    await delay(300);
    const db = getDb();
    if(db.newsletters) db.newsletters = db.newsletters.map(n => n.id === id ? { ...n, status: newStatus } : n);
    saveDb(db);
    return { success: true };
  },
  async deleteNewsletter(id) {
    await delay(300);
    const db = getDb();
    if(db.newsletters) db.newsletters = db.newsletters.filter(n => n.id !== id);
    saveDb(db);
  },

  // --------- AGGREGATED DASHBOARD OVERVIEW ----------
  async getDashboardOverview() {
    await delay(400); // Simulate network load
    const db = getDb();
    
    // Fallbacks just in case
    const contacts = db.contactInquiries || [];
    const services = db.serviceRequests || [];
    const suites = db.suiteRequests || [];
    const newsletters = db.newsletters || [];

    // All unified items
    const allItems = [
      ...contacts.map(item => ({ ...item, type: 'contact' })),
      ...services.map(item => ({ ...item, type: 'service' })),
      ...suites.map(item => ({ ...item, type: 'suite' })),
      ...newsletters.map(item => ({ ...item, type: 'newsletter' }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    // Distribution Data for Pie Chart
    const distribution = [
      { name: 'Contacts', value: contacts.length, color: '#3b82f6' },
      { name: 'Services', value: services.length, color: '#10b981' },
      { name: 'Suites', value: suites.length, color: '#f59e0b' },
      { name: 'Newsletters', value: newsletters.length, color: '#8b5cf6' }
    ].filter(d => d.value > 0);

    // Calculate daily volumes for the last 7 days line chart
    const volumeByDay = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      volumeByDay[dayLabel] = { name: dayLabel, Leads: 0 };
    }

    allItems.forEach(item => {
      const dayLabel = new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (volumeByDay[dayLabel]) {
        volumeByDay[dayLabel].Leads += 1;
      }
    });

    const timeline = Object.values(volumeByDay);

    // Filter counts
    const requiresAction = allItems.filter(item => ['Unread', 'Pending', 'Needs Review'].includes(item.status)).length;
    const resolved = allItems.filter(item => ['Resolved', 'Replied', 'Active'].includes(item.status)).length;

    return {
      totalLeads: allItems.length,
      requiresAction,
      resolved,
      recentActivity: allItems.slice(0, 5),
      distribution,
      timeline
    };
  }
};
