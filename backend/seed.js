const mongoose = require('mongoose');
const Profile = require('./models/Profile');

const MONGO_URI = 'mongodb://localhost:27017/profilesdb';

const profiles = [
  { fullName: 'Alice Johnson', role: 'Senior Developer', email: 'alice@example.com', department: 'Engineering' },
  { fullName: 'Bob Smith', role: 'UI Designer', email: 'bob@example.com', department: 'Creative' },
  { fullName: 'Carol White', role: 'Project Manager', email: 'carol@example.com', department: 'Operations' },
  { fullName: 'David Lee', role: 'Data Analyst', email: 'david@example.com', department: 'Finance' },
  { fullName: 'Eva Brown', role: 'QA Engineer', email: 'eva@example.com', department: 'Quality Assurance' },
  { fullName: 'Frank Miller', role: 'DevOps Engineer', email: 'frank@example.com', department: 'Infrastructure' },
  { fullName: 'Grace Chen', role: 'Product Owner', email: 'grace@example.com', department: 'Product' },
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    await Profile.deleteMany({});
    console.log('🗑️  Cleared existing profiles');
    await Profile.insertMany(profiles);
    console.log(`✅ Seeded ${profiles.length} profiles successfully`);
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
