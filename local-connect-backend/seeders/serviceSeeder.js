const Service = require('../models/Service');

// Mirrors the frontend's servicesByCategory map (servicepage.page.ts).
// Schema mapping: name -> name, desc -> description, icon -> imageUrl, + category, + price.
const servicesByCategory = {
  'Plumbing': [
    { name: 'Leak Repair',         desc: 'Fix leaking pipes and faucets.',       price: 20, icon: 'assets/leak-repair.png' },
    { name: 'Pipe Installation',   desc: 'Install new water or gas pipelines.',  price: 50, icon: 'assets/pipe-installation.png' },
    { name: 'Drain Cleaning',      desc: 'Unclog blocked drains and sinks.',     price: 20, icon: 'assets/drain-cleaning.png' },
    { name: 'Water Heater Repair', desc: 'Repair faulty water heaters.',         price: 50, icon: 'assets/water-heater.png' },
    { name: 'Toilet Repair',       desc: 'Fix toilet leaks or flushing issues.', price: 20, icon: 'assets/toilet-repair.png' },
    { name: 'Bathroom Fixture',    desc: 'Install sinks, faucets, or bathtubs.', price: 50, icon: 'assets/bathroom-fixture.png' },
    { name: 'Emergency Plumbing',  desc: '24/7 urgent plumbing repairs.',        price: 80, icon: 'assets/emergency-plumbing.png' },
    { name: 'Sewer Line Repair',   desc: 'Repair or replace sewer lines.',       price: 90, icon: 'assets/sewer-line-repair.png' },
  ],
  'Electrician': [
    { name: 'Wiring & Rewiring',         desc: 'Install new electrical wiring or rewire old systems.', price: 20, icon: 'assets/wiring-rewiring.png' },
    { name: 'Appliance Install',         desc: 'Install fans, lights, and air conditioners.',          price: 20, icon: 'assets/appliance-installation.png' },
    { name: 'Generator Repair',          desc: 'Repair backup systems.',                                price: 50, icon: 'assets/generator-repair.png' },
    { name: 'CCTV Installation',         desc: 'Set up surveillance.',                                  price: 50, icon: 'assets/cctv-installation.png' },
    { name: 'Lights Installation',       desc: 'Install indoor or outdoor lighting.',                   price: 20, icon: 'assets/lights-installation.png' },
    { name: 'Emergency Electrical',      desc: 'Fix urgent power issues.',                              price: 20, icon: 'assets/emergency-electrical.png' },
    { name: 'Solar System Installation', desc: 'Install rooftop solar panels and inverters.',           price: 80, icon: 'assets/solar-installation.png' },
  ],
  'Carpentry': [
    { name: 'Furniture Repair',     desc: 'Fix broken furniture, including chairs, tables, and cabinets.',                  price: 20, icon: 'assets/furniture-repair.png' },
    { name: 'Custom Furniture',     desc: 'Design and build furniture pieces based on preferences.',                        price: 20, icon: 'assets/custom-furniture.png' },
    { name: 'Door & Window',        desc: 'Fix or replace damaged doors and windows.',                                      price: 50, icon: 'assets/door-window.png' },
    { name: 'Cabinet Installation', desc: 'Install new cabinets for kitchens, bathrooms, or offices.',                      price: 50, icon: 'assets/cabinet-installtion.png' },
    { name: 'Wooden Flooring',      desc: 'Repair wooden floors, including parquet, hardwood, and laminate.',               price: 20, icon: 'assets/wooden-flooring.png' },
    { name: 'Bookshelf Assembly',   desc: 'Build or assemble bookshelves and storage units.',                               price: 20, icon: 'assets/book-shelf-assembling.png' },
    { name: 'Partition and Panel',  desc: 'Create or install wooden partitions for offices or homes.',                      price: 20, icon: 'assets/partition-panel.png' },
    { name: 'Wall Shelves',         desc: 'Install or repair wall-mounted shelves for storage or decor.',                   price: 20, icon: 'assets/wall-shelves.png' },
    { name: 'Furniture Assembly',   desc: 'Assemble furniture pieces like beds, desks, and tables from pre-packaged kits.', price: 20, icon: 'assets/furniture-assembling.png' },
    { name: 'Outdoor Furniture',    desc: 'Repair outdoor furniture such as garden chairs, picnic tables, and benches.',    price: 20, icon: 'assets/outdoor-furniture.png' },
  ],
  'Welding': [
    { name: 'Metal Repair',               desc: 'Repair broken or damaged metal components (beams, brackets, etc.).',      price: 20, icon: 'assets/metal-repair.png' },
    { name: 'Pipe Welding',               desc: 'Welding and repair of pipes for residential or industrial use.',          price: 50, icon: 'assets/pipe-welding.png' },
    { name: 'Vehicle Body Welding',       desc: 'Repair and restore vehicle body panels, chassis, or frames.',             price: 20, icon: 'assets/vehicle-body-welding.png' },
    { name: 'Gate and Fence Welding',     desc: 'Weld and repair metal gates, fences, and railings.',                      price: 20, icon: 'assets/gate-fence-welding.png' },
    { name: 'Artistic Metalwork',         desc: 'Custom welding for decorative art pieces or signs.',                      price: 20, icon: 'assets/artistic-metal-work.png' },
    { name: 'Machinery Repair',           desc: 'Weld and repair components of industrial or agricultural machine.',       price: 20, icon: 'assets/machinery-repair.png' },
    { name: 'Custom Metal Fabrication',   desc: 'Create bespoke metal products like tables, chairs, or decorative items.', price: 50, icon: 'assets/custom-metal-fabrication.png' },
    { name: 'Emergency Welding Services', desc: '24/7 welding support for urgent repairs.',                                price: 20, icon: 'assets/emergency-welding-services.png' },
  ],
  'House Keeping': [
    { name: 'Full-Time Keeper',    desc: 'Hire a live-in or full-time housekeeper for daily cleaning, laundry, and home maintenance.', price: 20, icon: 'assets/full-time-keeper.png' },
    { name: 'Part-Time Keeper',    desc: 'Hire a housekeeper for part-time services such as cleaning, organizing, and dusting.',       price: 20, icon: 'assets/part-time-keeper.png' },
    { name: 'Event Cleanup',       desc: 'Pre and post-event cleaning for parties, weddings, and corporate events.',                    price: 50, icon: 'assets/event-cleanup.png' },
    { name: 'Laundry & Ironing',   desc: 'Wash, dry, and iron clothes with professional care. Home pick-up and delivery.',             price: 50, icon: 'assets/laundry-ironing.png' },
    { name: 'Deep Home Cleaning',  desc: 'Thorough cleaning of all home areas, including kitchen, bathrooms, and furniture.',          price: 20, icon: 'assets/deep-home-cleaning.png' },
    { name: 'Kitchen Cleaning',    desc: 'Specialized cleaning for kitchen surfaces, appliances, cabinets, and sinks.',                price: 20, icon: 'assets/kitchen-cleaning.png' },
    { name: 'Bathroom Cleaning',   desc: 'Deep cleaning of toilets, showers, bathtubs, and sinks.',                                     price: 20, icon: 'assets/bathroom-cleaning.png' },
    { name: 'Carpet & Upholstery', desc: 'Professional steam cleaning for carpets, rugs, and sofas.',                                   price: 20, icon: 'assets/carpentry-upholstery.png' },
    { name: 'Home Organization',   desc: 'Declutter and organize wardrobes, kitchens, storage rooms, and offices.',                    price: 20, icon: 'assets/home-organization.png' },
    { name: 'Pet-friendly Keeper', desc: 'Cleaning services tailored for homes with pets. Includes pet hair removal.',                 price: 20, icon: 'assets/pet-friendly-keeper.png' },
  ],
  'Painting': [
    { name: 'Interior Wall Painting',            desc: 'Painting for bedrooms, living rooms, kitchens, and offices.',                       price: 20, icon: 'assets/interior-wall-painting.png' },
    { name: 'Exterior House Painting',           desc: 'Weather-resistant paint application for exterior walls.',                            price: 20, icon: 'assets/exterior-wall-painting.png' },
    { name: 'Decorate & Textured Wall Painting', desc: 'Custom textured patterns, stencils, or murals for a stylish finish.',               price: 50, icon: 'assets/decorate-structured-wall-painting.png' },
    { name: 'Rental Property Painting',          desc: 'Quick and budget-friendly painting service for rental houses and apartments.',     price: 20, icon: 'assets/rental-property-painting.png' },
    { name: 'Waterproof Coating',                desc: 'Special waterproof and anti-mold coatings for bathrooms and basements.',           price: 20, icon: 'assets/waterproof-coating.png' },
    { name: 'Gate Painting',                     desc: 'Rust-proof and weather-resistant coatings for fences, gates, and metal structures.', price: 20, icon: 'assets/gate-painting.png' },
    { name: 'Industrial & Commercial Painting',  desc: 'Painting of warehouses, factories, and commercial buildings.',                     price: 20, icon: 'assets/industrial-commercial-painting.png' },
    { name: 'Spray Painting Services',           desc: 'Professional spray painting for smooth and even coverage.',                         price: 20, icon: 'assets/spray-painting-services.png' },
    { name: 'Furniture & Wood Painting',         desc: 'Refinish and repaint wooden furniture, doors, and cabinets.',                       price: 20, icon: 'assets/furniture-wood-painting.png' },
    { name: 'Ceiling Painting',                  desc: 'Paint application for ceilings using specialized non-drip paints.',                 price: 50, icon: 'assets/ceiling-painting.png' },
  ],
  'Security': [
    { name: 'Security Guard Hiring',             desc: 'Hire trained and vetted security personnel for residential or commercial sites.', price: 20, icon: 'assets/security-guard-hiring.png' },
    { name: 'Alarm System Installation',         desc: 'Set up alarm systems for intrusion detection and emergency alerts.',              price: 50, icon: 'assets/alarm-systems-installation.png' },
    { name: 'CCTV Installation and Maintenance', desc: 'Install and maintain CCTV systems to monitor your premises.',                     price: 20, icon: 'assets/cctv-installation-maintenance.png' },
    { name: 'Access Control Systems',            desc: 'Install electronic access systems (e.g., keycards, biometric systems) for secure entry control.', price: 50, icon: 'assets/acess-control-systems.png' },
    { name: 'Emergency Security Services',       desc: '24/7 emergency security response for urgent situations.',                          price: 20, icon: 'assets/emergency-security-services.png' },
    { name: 'Event Security Services',           desc: 'Security personnel for events such as concerts, weddings, or corporate events.',  price: 20, icon: 'assets/event-security-services.png' },
  ],
  'Gardening': [
    { name: 'Lawn Maintenance',                desc: 'Regular mowing, edging, and lawn care.',                          price: 20, icon: 'assets/lawn-maintenance.png' },
    { name: 'Tree & Shrub Trimming',           desc: 'Trim and prune trees, shrubs, and hedges.',                       price: 40, icon: 'assets/tree-shrub-trimming.png' },
    { name: 'Landscape Design & Installation', desc: 'Design and install custom outdoor landscapes.',                   price: 80, icon: 'assets/landscape-desing-installation.png' },
    { name: 'Planting & Garden Installation',  desc: 'Plant flowers, shrubs, and trees in your garden.',                price: 30, icon: 'assets/planting-garden-installation.png' },
    { name: 'Garden Seasonal Maintenance',     desc: 'Seasonal care including weeding, fertilizing, and cleanup.',      price: 25, icon: 'assets/garden-seasonal-maintenance.png' },
    { name: 'Irrigation System Installation',  desc: 'Install sprinkler and drip irrigation systems.',                  price: 70, icon: 'assets/irrigation-system-installation.png' },
    { name: 'Mulching Services',               desc: 'Apply mulch to garden beds for moisture and weed control.',       price: 30, icon: 'assets/mulching-services.png' },
    { name: 'Pest Control for Gardens',        desc: 'Treat and prevent pests and disease in your garden.',             price: 40, icon: 'assets/pest-control-for-gardens.png' },
  ],
  'HVAC Technician': [
    { name: 'HVAC Installation',           desc: 'Install central heating, ventilation, and AC systems.',           price: 80, icon: 'assets/hvac-installation.png' },
    { name: 'AC Repair & Maintenance',     desc: 'Repair faulty AC units and routine maintenance.',                 price: 40, icon: 'assets/ac-repair-maintenance.png' },
    { name: 'Heating System Repair',       desc: 'Repair and service furnaces, heaters, and boilers.',              price: 50, icon: 'assets/heating-system-repair.png' },
    { name: 'Duct Cleaning & Sealing',     desc: 'Clean and seal HVAC ductwork for better airflow and efficiency.', price: 60, icon: 'assets/duct-cleaning-sealing.png' },
    { name: 'System Tune-Up & Inspection', desc: 'Annual tune-up and inspection of your HVAC system.',              price: 30, icon: 'assets/system-tune-up-inspection.png' },
    { name: 'Emergency HVAC Services',     desc: '24/7 emergency response for heating and cooling issues.',         price: 90, icon: 'assets/emergency-hvac-services.png' },
  ],
  'Gutter Cleaning': [
    { name: 'Standard Gutter Cleaning',       desc: 'Clear leaves and debris from gutters and downspouts.',              price: 30, icon: 'assets/standard-gutter-cleaning.png' },
    { name: 'Deep Gutter Cleaning',           desc: 'Thorough cleaning including buildup, sludge, and stuck debris.',    price: 50, icon: 'assets/deep-gutter-cleaning.png' },
    { name: 'Commercial Gutter Cleaning',     desc: 'Cleaning service for office buildings and commercial properties.',  price: 80, icon: 'assets/commercial-gutter-cleaning.png' },
    { name: 'Seasonal Gutter Maintenance',    desc: 'Scheduled seasonal upkeep to keep gutters flowing year-round.',     price: 40, icon: 'assets/seasonal-gutter-maintenance.png' },
    { name: 'Gutter Repair & Cleaning Combo', desc: 'Repair leaks and damage plus full gutter cleaning in one visit.',   price: 60, icon: 'assets/gutter-repair-cleaning-combo.png' },
  ],
  'Tailoring': [
    { name: 'Clothing Alterations', desc: 'Resize and alter garments.',                  price: 15, icon: 'assets/clothing-alterations.svg' },
    { name: 'Custom Tailoring',     desc: 'Made-to-measure clothing.',                   price: 60, icon: 'assets/custom-tailoring.svg' },
    { name: 'Hemming & Stitching',  desc: 'Hem pants, skirts, and curtains.',            price: 10, icon: 'assets/hemming-stitching.svg' },
    { name: 'Zipper Replacement',   desc: 'Replace broken zippers.',                     price: 15, icon: 'assets/zipper-replacement.svg' },
    { name: 'Embroidery',           desc: 'Custom embroidery on clothing or fabric.',    price: 25, icon: 'assets/embroidery.svg' },
  ],
  'Beautician': [
    { name: 'Haircut & Styling',   desc: 'Haircuts, blowouts, and styling.',         price: 25,  icon: 'assets/haircut-styling.svg' },
    { name: 'Facial & Skincare',   desc: 'Facials and skincare treatments.',         price: 40,  icon: 'assets/facial-skincare.svg' },
    { name: 'Makeup Services',     desc: 'Professional makeup for events.',          price: 50,  icon: 'assets/makeup-services.svg' },
    { name: 'Manicure & Pedicure', desc: 'Nail care for hands and feet.',            price: 30,  icon: 'assets/manicure-pedicure.svg' },
    { name: 'Hair Coloring',       desc: 'Color, highlights, and treatments.',       price: 60,  icon: 'assets/hair-coloring.svg' },
    { name: 'Bridal Makeup',       desc: 'Complete bridal makeup and hair package.', price: 120, icon: 'assets/bridal-makeup.svg' },
  ],
  'Dry Cleaner': [
    { name: 'Dry Cleaning',             desc: 'Professional dry cleaning for garments.',          price: 15, icon: 'assets/dry-cleaning.svg' },
    { name: 'Laundry Service',          desc: 'Wash, dry, and fold laundry.',                     price: 20, icon: 'assets/laundry-service.svg' },
    { name: 'Ironing & Pressing',       desc: 'Iron and press clothing.',                         price: 10, icon: 'assets/ironing-pressing.svg' },
    { name: 'Stain Removal',            desc: 'Specialized treatment for tough stains.',          price: 25, icon: 'assets/stain-removal.svg' },
    { name: 'Suit Cleaning',            desc: 'Professional cleaning for suits and formal wear.', price: 30, icon: 'assets/suit-cleaning.svg' },
    { name: 'Curtain & Drape Cleaning', desc: 'Clean curtains and home drapery.',                 price: 35, icon: 'assets/curtain-cleaning.svg' },
  ],
};

const flattenServices = () => {
  const all = [];
  for (const [category, list] of Object.entries(servicesByCategory)) {
    for (const s of list) {
      all.push({
        name: s.name,
        description: s.desc,
        imageUrl: s.icon,
        category,
        price: s.price,
      });
    }
  }
  return all;
};

const seedServices = async () => {
  try {
    await Service.deleteMany({});
    const docs = flattenServices();
    await Service.insertMany(docs);
    console.log(`Services seeded successfully (${docs.length})`);
  } catch (error) {
    console.error('Error seeding services:', error);
  }
};

module.exports = seedServices;
