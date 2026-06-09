const Category = require('../models/Category');

const categories = [
  { name: 'Plumbing',        image: 'assets/plumbing.png',        description: 'Expert plumbing services and repairs' },
  { name: 'Electrician',     image: 'assets/electrician.png',     description: 'Electrical repairs, wiring, and installations' },
  { name: 'Carpentry',       image: 'assets/carpentry.png',       description: 'Custom carpentry and woodworking services' },
  { name: 'Welding',         image: 'assets/welder.png',          description: 'Professional welding services for all your needs' },
  { name: 'House Keeping',   image: 'assets/house-keeping.png',   description: 'Complete housekeeping and cleaning services' },
  { name: 'Painting',        image: 'assets/painter.png',         description: 'Interior and exterior painting services' },
  { name: 'Security',        image: 'assets/security.png',        description: 'Security guards, alarms, and surveillance' },
  { name: 'Gardening',       image: 'assets/gardening.png',       description: 'Lawn care, landscaping, and garden maintenance' },
  { name: 'HVAC Technician', image: 'assets/technician.png',      description: 'HVAC installation, repair, and maintenance' },
  { name: 'Gutter Cleaning', image: 'assets/gutter-cleaning.png', description: 'Gutter cleaning, repair, and installation' },
  { name: 'Tailoring',       image: 'assets/tailoring.png',       description: 'Clothing alterations, tailoring, and embroidery' },
  { name: 'Beautician',      image: 'assets/beautician.png',      description: 'Salon services, makeup, and beauty treatments' },
  { name: 'Dry Cleaner',     image: 'assets/dry-cleaner.png',     description: 'Dry cleaning, laundry, and stain removal' },
];

const seedCategories = async () => {
  try {
    await Category.deleteMany({});
    await Category.insertMany(categories);
    console.log(`Categories seeded successfully (${categories.length})`);
  } catch (error) {
    console.error('Error seeding categories:', error);
  }
};

module.exports = seedCategories;
