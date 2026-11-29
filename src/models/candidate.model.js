import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true, // one candidacy per student, across all positions
  },
  position: { type: String, required: true, trim: true },
  ballotNumber: { type: Number, required: true },
});

// ballot numbers are unique within a position
candidateSchema.index({ position: 1, ballotNumber: 1 }, { unique: true });

const Candidate = mongoose.model("Candidate", candidateSchema);
export default Candidate;
