import mongoose from "mongoose"

const candidateSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    position: {
        type: String,
        required: true
    },

    ballotNumber: {
        type: Int32,
        required: true,
        unique: true
    }
})

const Candidate = mongoose.model('Candidate', candidateSchema)
export default Candidate