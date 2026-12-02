import Property from '../models/Property.js';
import Project from '../models/Project.js';
import Testimonial from '../models/Testimonial.js';
import Admin from '../models/Admin.js';
import Enquiry from '../models/Enquiry.js';
import { sampleProperties, sampleProjects, sampleTestimonials, sampleEnquiries } from './seedData.js';

export const seedDatabaseIfEmpty = async () => {
  try {
    // 1. Seed or Refresh Properties (upgrade legacy Unsplash sample records cleanly)
    const propCount = await Property.countDocuments();
    const legacyPropQuery = {
      $or: [
        { imageUrl: /^https:\/\/images\.unsplash\.com\// },
        { description: /\[Sample Property Listing\]/ },
      ],
    };
    const legacyPropCount = await Property.countDocuments(legacyPropQuery);

    if (propCount === 0 || legacyPropCount > 0) {
      if (legacyPropCount > 0) {
        await Property.deleteMany(legacyPropQuery);
      }
      const existingTitles = new Set((await Property.find({}, 'title')).map((p) => p.title));
      const cleanProps = sampleProperties
        .filter((p) => !existingTitles.has(p.title))
        .map(({ _id, ...rest }) => rest);
      if (cleanProps.length > 0) {
        await Property.insertMany(cleanProps);
      }
      console.log(`🌱 Synced ${cleanProps.length} verified properties into MongoDB.`);
    }

    // 2. Seed or Refresh Projects (upgrade legacy Unsplash sample records cleanly)
    const projCount = await Project.countDocuments();
    const legacyProjQuery = {
      $or: [
        { imageUrl: /^https:\/\/images\.unsplash\.com\// },
        { description: /\[Sample (Construction|Interior) Project\]/ },
      ],
    };
    const legacyProjCount = await Project.countDocuments(legacyProjQuery);

    if (projCount === 0 || legacyProjCount > 0) {
      if (legacyProjCount > 0) {
        await Project.deleteMany(legacyProjQuery);
      }
      const existingTitles = new Set((await Project.find({}, 'title')).map((p) => p.title));
      const cleanProjects = sampleProjects
        .filter((p) => !existingTitles.has(p.title))
        .map(({ _id, ...rest }) => rest);
      if (cleanProjects.length > 0) {
        await Project.insertMany(cleanProjects);
      }
      console.log(`🌱 Synced ${cleanProjects.length} verified projects into MongoDB.`);
    }

    // Normalize category naming for Interiors executive suites
    await Project.updateMany(
      { division: 'Interiors', category: 'Executive Offices' },
      { $set: { category: 'Executive Suites' } }
    );

    // 3. Seed Testimonials
    const testCount = await Testimonial.countDocuments();
    if (testCount === 0) {
      const cleanTestimonials = sampleTestimonials.map(({ _id, ...rest }) => rest);
      await Testimonial.insertMany(cleanTestimonials);
      console.log(`🌱 Auto-seeded ${cleanTestimonials.length} client testimonials into MongoDB.`);
    }

    // 4. Seed Inquiries
    const enqCount = await Enquiry.countDocuments();
    if (enqCount === 0) {
      const cleanEnquiries = sampleEnquiries.map(({ _id, ...rest }) => rest);
      await Enquiry.insertMany(cleanEnquiries);
      console.log(`🌱 Auto-seeded ${cleanEnquiries.length} sample inquiries into MongoDB.`);
    }

    // 5. Seed Admin User
    const defaultEmail = (process.env.DEFAULT_ADMIN_EMAIL || 'admin@anubhutigroup.com').toLowerCase();
    const defaultPass = process.env.DEFAULT_ADMIN_PASSWORD || 'Admin@Anubhuti2026#';
    const adminExists = await Admin.findOne({ email: defaultEmail });
    if (!adminExists) {
      await Admin.create({
        username: 'anubhuti_admin',
        email: defaultEmail,
        password: defaultPass,
        role: 'Super Admin',
      });
      console.log(`👑 Auto-seeded default admin user: ${defaultEmail}`);
    } else {
      // Ensure password hash is valid
      const isMatch = await adminExists.matchPassword(defaultPass);
      if (!isMatch) {
        adminExists.password = defaultPass;
        await adminExists.save();
        console.log(`👑 Re-synchronized admin password hash for: ${defaultEmail}`);
      }
    }
  } catch (err) {
    console.warn('⚠️ Auto-seed notice:', err.message);
  }
};
