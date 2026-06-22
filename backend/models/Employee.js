import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    joiningDate: {
      type: Date,
      required: true,
    },
    leaveBalance: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      default: "Active",
    },
    leaveBalance: {
      annual: {
        type: Number,
        default: 24,
      },

      sick: {
        type: Number,
        default: 12,
      },

      casual: {
        type: Number,
        default: 6,
      },
    },
    isFirstLogin: {
      type: Boolean,
      default: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["HR", "EMPLOYEE", "MANAGER", "ADMIN"],
    },
  },
  {
    timestamps: true,
  },
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
