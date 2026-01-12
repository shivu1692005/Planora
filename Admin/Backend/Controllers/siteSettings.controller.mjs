import SiteSettings from '../Models/siteSettings.model.mjs';
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
const { ObjectId } = mongoose.Types;
import { fileURLToPath } from "url";

export const toggleMaintenanceMode = async (req,res) =>{
    try {
        const currentData = await SiteSettings.findOne();
        const updateRes = await SiteSettings.findByIdAndUpdate(currentData._id,{maintenanceMode:!currentData.maintenanceMode},{new:true});
        res.status(200).json({
            success:true,
            message:`Maintenance Mode ${(updateRes.maintenanceMode)?'On':'Off'} Successfully.`,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:`Error While Toggling Maintenance Mode`,
            error:error.message,
        });
    }
}

export const fetchSiteSettings = async (req,res) =>{
    try {
        const MaintenanceMode = await SiteSettings.findOne();
        res.status(200).json({
            success:true,
            MaintenanceMode:MaintenanceMode.maintenanceMode,
            message:`Site Settings Data Fetch Successfully.`,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:`Error While Fetching Site Settings Data`,
            error:error.message,
        });
    }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const exportDatabase = async (req, res) => {
    try {

         // Get the active MongoDB connection
        const db = mongoose.connection.db;
        const dbName = db.databaseName;

        // Get all collections in the database
        const collections = await db.listCollections().toArray();

        if (collections.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No collections found in database',
            });
        }

        // Prepare an object to store all data
        const exportData = {};

        // Loop through every collection and fetch all documents
        for (const coll of collections) {
        const collection = db.collection(coll.name);
            const documents = await collection.find({}).toArray();
            exportData[coll.name] = documents; // store collection data
        }

        // Ensure export directory exists
        const exportDir = path.join(__dirname, "../exports");
        if (!fs.existsSync(exportDir)) {
            fs.mkdirSync(exportDir);
        }

        // Create a timestamped backup filename
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const filePath = path.join(exportDir, `${dbName}_backup_${timestamp}.json`);

        // Write the full database JSON to a file
        fs.writeFileSync(filePath, JSON.stringify(exportData, null, 2));

        res.download(filePath, `${dbName}_backup.json`, (err) => {
            if (err) {
                console.error("❌ Error sending file:", err);
                return res.status(500).json({ message: "Error downloading file" });
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error While Exporting Database',
            error: error.message,
        });
    }
};

export const importDatabase = async (req, res) => {
  try {
    // Check if a file was uploaded
    if (!req.file) {
      return res.status(400).json({
            success: false,
            message: 'No File Uploaded',
        });
    }

    const filePath = path.join(__dirname, "../imports", req.file.filename);

    // Read file contents
    const rawData = fs.readFileSync(filePath, "utf-8");

    // Parse JSON backup file
    const backupData = JSON.parse(rawData);
    // Get active database reference
    const db = mongoose.connection.db;

    // Loop through all collections in the JSON
    for (const [collectionName, documents] of Object.entries(backupData)) {
      console.log(`Restoring collection: ${collectionName} with ${documents.length} documents.`);
      const collection = db.collection(collectionName);
      // Optional: clear existing data before restoring
      await collection.deleteMany({});

      const now = new Date();

      const cleanedDocs = documents.map((doc) => {
        const newDoc = {};

        for (const key in doc) {
          let value = doc[key];

          // 🔹 Remove unwanted fields
          if (["__v"].includes(key)) continue;

          // 🔹 Convert _id and other MongoDB ObjectId fields
          if (key.includes("_id") && key != "transaction_id") {
             // If it's already an ObjectId, keep it
            if (mongoose.isValidObjectId(value)) {
                value = new ObjectId(value);
            } else {
                console.warn(`Skipping invalid _id: ${value}`);
                continue; // skip or generate new ObjectId if necessary
            }
          }

          // 🔹 Convert ISO date strings to Date objects
          else if (
            typeof value === "string" &&
            /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)
          ) {
            value = new Date(value);
          }

          newDoc[key] = value;
        }

        return newDoc;
      });

      // Insert cleaned data
      if (cleanedDocs.length > 0) {
        await collection.insertMany(cleanedDocs);
      }
    }

    // Delete uploaded file after successful import
    await fs.unlinkSync(filePath);

    return res.status(200).json({
        success:true,
        message:`Database restored successfully!`,
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error While Exporting Database',
        error: error.message,
    });
  }
};