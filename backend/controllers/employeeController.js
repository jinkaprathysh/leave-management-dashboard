import Employee from "../models/Employee.js";
import bcrypt from "bcryptjs";
import { sendEmployeeCredentials } from "../utils/sendEmail.js";
const generatePassword = () => {
  return Math.random().toString(36).slice(-8);
};

export const createEmployee = async (req, res) => {
  try {
    const tempPassword = generatePassword();

    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const employee = await Employee.create({
      employeeId: req.body.employeeId,

      firstName: req.body.firstName,

      lastName: req.body.lastName,

      email: req.body.email,

      phone: req.body.phone,

      department: req.body.department,

      designation: req.body.designation,

      manager: req.body.manager,

      joiningDate: req.body.joiningDate,

      status: req.body.status,

      password: hashedPassword,

      role: req.body.role,
      leaveBalance: {
        annual: req.body.annualLeave || 24,

        sick: req.body.sickLeave || 12,

        casual: req.body.casualLeave || 6,
      },

      isFirstLogin: true,
    });
    await sendEmployeeCredentials(
      employee.email,
      employee.firstName,
      tempPassword,
      employee.role,
    );
    res.status(201).json({
      success: true,
      message: "Employee created successfully",

      tempPassword, // temporary for testing

      data: employee,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to create employee",
      error: error.message,
    });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: employees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmployeeProfile = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).select("-password");

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
