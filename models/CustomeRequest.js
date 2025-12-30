import mongoose from "mongoose";

const customRequestSchema = new mongoose.Schema(
    {
        // If user is logged in
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false, // optional if guest requests are allowed
        },

        projectType: {
            type: String,
            trim: true,
            maxlength: 100,
        },

        message: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
        },

        quantity: {
            type: Number,
            min: 1,
            default: null,
        },

        scope: {
            type: String,
            enum: ["Educational", "Research", "Commercial", "Hobby", "Industrial"],
            default: "Educational",
        },

        inspirationImages: [
            {
                type: String, // image URL from upload API
            },
        ],

        confirmed: {
            type: Boolean,
            required: true,
            default: false,
        },

        status: {
            type: String,
            enum: ["Pending", "Reviewed", "In Progress", "Completed", "Rejected"],
            default: "Pending",
        },

        adminResponse: {
            type: String,
            default: "",
        },

        submittedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true, // adds createdAt & updatedAt
    }
);

export default mongoose.model("CustomRequest", customRequestSchema);
