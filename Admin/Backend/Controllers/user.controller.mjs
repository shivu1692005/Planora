import User from '../Models/user.model.mjs';

export const toggleUserBlock = async (req,res) =>{
    try {
        const {user_id,isBlocked} = req.body;
        const updateUser = await User.findByIdAndUpdate(user_id,{isBlocked},{new:true});
        res.status(201).json({
            success:true,
            message:`User ${(isBlocked)?'Blocked':'Unblocked'} Successfully.`,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:`Error While Toggling User Access`,
            error:error.message,
        });
    }
}

export const getAllUserData = async (req,res) => {
    try {
        const users = await User.find();
        if(users){
            return res.status(200).json({
                success:true,
                message:'Users Found Successfully',
                users:users,
            });
        }else{
             return res.status(400).json({
                success:false,
                message:'Users Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching Users Data',
            error:error.message,
        });
    }
}

export const getUserAnalyticsData = async (req, res) => {
  try {
    const totalData = await User.aggregate([
      {
        $group: {
          _id: null,
          users: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          users: 1,
        },
      },
    ]);

    const usersData = await User.aggregate([
      {
        $group: {
          _id: "$isOrganizer",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          isOrganizer: "$_id",
          count: 1,
        },
      },
    ]);

    if (totalData && usersData) {
      return res.status(200).json({
        success: true,
        message: "User Analytics Found Successfully",
        totalData,
        usersData,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "User Analytics Not Found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error while Fetching User Analytics Data",
      error: error.message,
    });
  }
};
