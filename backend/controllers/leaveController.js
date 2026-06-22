import Leave from "../models/Leave.js";
import Notification from "../models/Notification.js";

export const createLeave = async (req, res) => {
  try {
    const leave = await Leave.create(req.body);

    const fromDate = new Date(leave.fromDate)
      .toLocaleDateString("en-GB")
      .replace(/\//g, "-");

    const toDate = new Date(leave.toDate)
      .toLocaleDateString("en-GB")
      .replace(/\//g, "-");

    await Notification.create({
      title: "New Leave Request Submitted",
      message: `${leave.employeeName} submitted a ${leave.leaveType} request from ${fromDate} to ${toDate}.`,
      role: "HR",
    });

    res.status(201).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: leaves,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateLeave = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave not found",
      });
    }

    // Create notification only when status exists
    if (req.body.status) {
      await Notification.create({
        title: `Leave ${req.body.status}`,
        message: `${leave.employeeName}'s ${leave.leaveType} request has been ${req.body.status.toLowerCase()}.`,
        role: "Employee",
      });
    }

    res.status(200).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    console.log("UPDATE ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const deleteLeave = async (req, res) => {
  try {
    await Leave.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Leave deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateLeaveStatus = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmployeeDashboard = async (req, res) => {
  try {
    const email = req.params.email;

    const leaves = await Leave.find({
      employeeEmail: email,
    }).sort({
      createdAt: -1,
    });

    const pendingLeaves = leaves.filter(
      (leave) => leave.status === "Pending",
    ).length;

    const approvedLeaves = leaves.filter(
      (leave) => leave.status === "Approved",
    ).length;

    const rejectedLeaves = leaves.filter(
      (leave) => leave.status === "Rejected",
    ).length;

    res.status(200).json({
      success: true,
      pendingLeaves,
      approvedLeaves,
      rejectedLeaves,
      recentRequests: leaves.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getLeaveUsage = async (req, res) => {
  try {
    const email = req.params.email;

    const approvedLeaves = await Leave.find({
      employeeEmail: email,
      status: "Approved",
    });

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const monthlyData = months.map((month) => ({
      month,
      days: 0,
    }));

    approvedLeaves.forEach((leave) => {
      const start = new Date(leave.fromDate);
      const end = new Date(leave.toDate);

      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

      const monthIndex = start.getMonth();

      monthlyData[monthIndex].days += days;
    });

    res.json(monthlyData);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getHrDashboard = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });

    const pendingLeaves = leaves.filter(
      (leave) => leave.status === "Pending",
    ).length;

    const approvedLeaves = leaves.filter(
      (leave) => leave.status === "Approved",
    ).length;

    const rejectedLeaves = leaves.filter(
      (leave) => leave.status === "Rejected",
    ).length;

    const recentRequests = leaves.slice(0, 10);

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const employeeCount = new Set(leaves.map((leave) => leave.employeeEmail))
      .size;
    const chartData = months.map((month) => ({
      month,
      days: 0,
    }));

    leaves.forEach((leave) => {
      if (leave.status === "Approved") {
        const start = new Date(leave.fromDate);
        const end = new Date(leave.toDate);

        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

        const monthIndex = start.getMonth();

        chartData[monthIndex].days += days;
      }
    });

    res.status(200).json({
      success: true,
      pendingLeaves,
      employeeCount,
      approvedLeaves,
      rejectedLeaves,
      recentRequests,
      chartData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
