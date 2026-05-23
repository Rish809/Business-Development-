const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const User = require('../models/User');
const Lead = require('../models/Lead');
const Deal = require('../models/Deal');
const Communication = require('../models/Communication');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('🗄️  Connected to DB');

  // Clear existing data
  await Promise.all([User.deleteMany(), Lead.deleteMany(), Deal.deleteMany(), Communication.deleteMany()]);
  console.log('🧹 Cleared old data');

  // Create users
  const users = await User.create([
    { name: 'Admin User',    email: 'admin@crm.com',   password: 'Admin@123',   role: 'admin',         target: { monthly: 5000000, quarterly: 15000000 } },
    { name: 'Ravi Kumar',    email: 'ravi@crm.com',    password: 'Ravi@123',    role: 'bda_senior',    target: { monthly: 700000,  quarterly: 2100000  } },
    { name: 'Priya Sharma',  email: 'priya@crm.com',   password: 'Priya@123',   role: 'bda_senior',    target: { monthly: 600000,  quarterly: 1800000  } },
    { name: 'Amit Mehta',    email: 'amit@crm.com',    password: 'Amit@123',    role: 'bda_associate', target: { monthly: 400000,  quarterly: 1200000  } },
    { name: 'Sneha Kapoor',  email: 'sneha@crm.com',   password: 'Sneha@123',   role: 'bda_associate', target: { monthly: 300000,  quarterly: 900000   } },
  ]);
  console.log(`✅ Created ${users.length} users`);

  const [admin, ravi, priya, amit, sneha] = users;

  // Create leads
  const leads = await Lead.create([
    {
      companyName: 'Tata AutoComp Systems', industry: 'Automobile',
      contactName: 'Ramesh Iyer', contactEmail: 'r.iyer@tataac.com', contactPhone: '9876543210',
      contactDesignation: 'GM - Procurement', status: 'negotiation', temperature: 'hot',
      source: 'cold_outreach', dealValue: 2800000, probability: 75,
      city: 'Pune', state: 'Maharashtra',
      assignedTo: ravi._id, createdBy: admin._id,
      notes: 'Very interested. Final price negotiation in progress.',
      tags: ['auto', 'high-value', 'priority'],
    },
    {
      companyName: 'Mahindra Heavy Engineering', industry: 'Industrial Machinery',
      contactName: 'Suresh Patil', contactEmail: 's.patil@mahindra.com', contactPhone: '9123456789',
      contactDesignation: 'VP - Operations', status: 'proposal_sent', temperature: 'hot',
      source: 'referral', dealValue: 4500000, probability: 60,
      city: 'Mumbai', state: 'Maharashtra',
      assignedTo: priya._id, createdBy: admin._id,
      notes: 'Proposal submitted. Follow-up meeting next week.',
      tags: ['industrial', 'high-value'],
    },
    {
      companyName: 'Bharat Forge Ltd', industry: 'Metal Forging',
      contactName: 'Dinesh Kulkarni', contactEmail: 'd.kulkarni@bharatforge.com', contactPhone: '9012345678',
      contactDesignation: 'Director - Supply Chain', status: 'qualified', temperature: 'warm',
      source: 'trade_show', dealValue: 1800000, probability: 45,
      city: 'Pune', state: 'Maharashtra',
      assignedTo: ravi._id, createdBy: ravi._id,
      notes: 'Met at Pune Manufacturing Expo. Interested in Q3 procurement.',
    },
    {
      companyName: 'Ashok Leyland', industry: 'Commercial Vehicles',
      contactName: 'Karthik Raj', contactEmail: 'k.raj@ashokleyland.com', contactPhone: '9234567890',
      contactDesignation: 'Sr. Manager - Purchase', status: 'proposal_sent', temperature: 'warm',
      source: 'email_campaign', dealValue: 3200000, probability: 50,
      city: 'Chennai', state: 'Tamil Nadu',
      assignedTo: priya._id, createdBy: admin._id,
    },
    {
      companyName: 'Hero MotoCorp Ltd', industry: 'Two-Wheeler Manufacturing',
      contactName: 'Ankit Verma', contactEmail: 'a.verma@heromotocorp.com', contactPhone: '9345678901',
      contactDesignation: 'Manager - Procurement', status: 'contacted', temperature: 'cold',
      source: 'inbound', dealValue: 1100000, probability: 25,
      city: 'Delhi', state: 'Delhi',
      assignedTo: amit._id, createdBy: amit._id,
    },
    {
      companyName: 'Larsen & Toubro', industry: 'Engineering & Construction',
      contactName: 'Vinod Menon', contactEmail: 'v.menon@lntecc.com', contactPhone: '9456789012',
      contactDesignation: 'DGM - Procurement', status: 'won', temperature: 'hot',
      source: 'referral', dealValue: 6200000, probability: 100,
      city: 'Mumbai', state: 'Maharashtra',
      assignedTo: ravi._id, createdBy: admin._id,
    },
    {
      companyName: 'Kirloskar Electric', industry: 'Electrical Equipment',
      contactName: 'Pradeep Nair', contactEmail: 'p.nair@kirloskar.com', contactPhone: '9567890123',
      contactDesignation: 'Head - Sourcing', status: 'new', temperature: 'cold',
      source: 'cold_outreach', dealValue: 900000, probability: 15,
      city: 'Bengaluru', state: 'Karnataka',
      assignedTo: sneha._id, createdBy: sneha._id,
    },
  ]);
  console.log(`✅ Created ${leads.length} leads`);

  // Create a won deal
  await Deal.create({
    lead: leads[5]._id,
    closedBy: ravi._id,
    amount: 6200000,
    status: 'won',
    description: 'Annual supply contract for precision components',
    product: 'Industrial Component Supply',
    paymentTerms: 'net_30',
  });
  console.log('✅ Created sample deal');

  // Create communications
  await Communication.create([
    {
      lead: leads[0]._id, doneBy: ravi._id, type: 'call', direction: 'outbound',
      subject: 'Price negotiation call', notes: 'Discussed pricing. Client wants 5% discount. Escalating to manager.',
      outcome: 'follow_up', duration: 35, scheduledAt: new Date(),
    },
    {
      lead: leads[1]._id, doneBy: priya._id, type: 'meeting', direction: 'outbound',
      subject: 'Product demo at their office', notes: 'Live demo went well. They liked the reporting module.',
      outcome: 'proposal_requested', duration: 90, scheduledAt: new Date(Date.now() - 86400000),
    },
    {
      lead: leads[2]._id, doneBy: ravi._id, type: 'email', direction: 'outbound',
      subject: 'Sending product brochure', notes: 'Sent detailed brochure. Awaiting response.',
      outcome: 'follow_up', scheduledAt: new Date(Date.now() - 172800000),
    },
  ]);
  console.log('✅ Created sample communications');

  console.log('\n🎉 Seed complete! Login credentials:');
  console.log('   Admin:  admin@crm.com / Admin@123');
  console.log('   BDA Sr: ravi@crm.com  / Ravi@123');
  console.log('   BDA Sr: priya@crm.com / Priya@123');

  mongoose.disconnect();
};

seed().catch((err) => { console.error(err); process.exit(1); });
