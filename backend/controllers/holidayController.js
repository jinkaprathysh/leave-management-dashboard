import Holiday from "../models/Holiday.js";

export const createHoliday = async (req, res) => {
  try {
    const holiday = await Holiday.create(req.body);

    res.status(201).json({
      success: true,
      data: holiday,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getHolidays = async (req, res) => {
  try {
    const holidays = await Holiday.find().sort({
      holidayDate: 1,
    });

    res.status(200).json({
      success: true,
      data: holidays,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
