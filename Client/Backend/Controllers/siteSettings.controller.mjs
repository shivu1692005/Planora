import SiteSettings from '../Models/siteSettings.model.mjs';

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